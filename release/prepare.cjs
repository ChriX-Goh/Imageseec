// Prepare store artwork and plain text descriptions from the authored sources.
// Development only: npm install --no-save --package-lock=false sharp
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const here = __dirname;
const write = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, value); };
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
function imageMetadata(file) {
  const data = fs.readFileSync(file);
  if (data.length >= 24 && data.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20), format: 'png' };
  }
  if (data.length >= 4 && data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2;
    while (offset + 4 < data.length) {
      if (data[offset] !== 0xff) { offset++; continue; }
      while (data[offset] === 0xff) offset++;
      const marker = data[offset++];
      if (marker === 0xd9 || marker === 0xda) break;
      if (marker >= 0xd0 && marker <= 0xd7) continue;
      if (offset + 2 > data.length) break;
      const length = data.readUInt16BE(offset);
      const isFrame = [0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker);
      if (isFrame && length >= 7 && offset + 7 <= data.length) {
        return { width: data.readUInt16BE(offset + 5), height: data.readUInt16BE(offset + 3), format: 'jpeg' };
      }
      if (length < 2) break;
      offset += length;
    }
  }
  throw new Error(`Unsupported or invalid image: ${path.basename(file)}`);
}
for (const locale of fs.readdirSync(path.join(root, '_locales'))) {
  const messages = JSON.parse(fs.readFileSync(path.join(root, '_locales', locale, 'messages.json'), 'utf8'));
  write(path.join(here,`listing/${locale}-title.txt`), messages.extName.message + '\n');
  write(path.join(here,`listing/${locale}-summary.txt`), messages.extDescription.message + '\n');
}
const policy = fs.readFileSync(path.join(root,'PRIVACY.md'),'utf8').replace(/^\uFEFF/,'').trim();
const content = policy.split(/\n\s*\n/).map(block => {
  if (block.startsWith('# ')) return `<h1>${escape(block.slice(2))}</h1>`;
  if (block.startsWith('## ')) return `<h2>${escape(block.slice(3))}</h2>`;
  return `<p>${escape(block).replace(/`([^`]+)`/g,'<code>$1</code>')}</p>`;
}).join('\n');
write(path.join(here,'web/privacy.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Imageseec Privacy Policy</title><meta name="description" content="How Imageseec handles local settings, webpage images and network requests."><style>body{margin:0;background:#f6f7fb;color:#242a38;font:16px/1.75 system-ui,sans-serif}main{max-width:780px;margin:auto;padding:48px 24px 72px}h1{font-size:32px;line-height:1.25}h2{font-size:21px;margin-top:34px}p{margin:16px 0}code{font-size:.88em;background:#e7ebf4;padding:2px 4px;border-radius:4px}</style></head><body><main>${content}</main></body></html>\n`);
(async () => {
  const assets = path.join(here, 'assets'); fs.mkdirSync(assets,{recursive:true});
  // Keep the store icon in sync with the runtime extension icon.
  fs.copyFileSync(path.join(root, 'icons', '128.png'), path.join(assets, 'store-icon-128.png'));
  // Promotional artwork is authored separately. Validate the selected versions
  // here instead of regenerating the former dark-gradient placeholders.
  for (const [name,width,height] of [
    ['promo-small-v5-440x280.jpg',440,280],
    ['promo-marquee-v5-1400x560.jpg',1400,560],
  ]) {
    const file = path.join(assets,name);
    if (!fs.existsSync(file)) throw new Error(`Missing current promotional artwork: ${name}`);
    const metadata = imageMetadata(file);
    if (metadata.width !== width || metadata.height !== height || !['jpeg','jpg'].includes(metadata.format)) {
      throw new Error(`Unexpected promotional artwork dimensions or format: ${name}`);
    }
  }
  for (const name of [
    'store-screenshot-01-viewer-v5-1280x800.jpg',
    'store-screenshot-02-compare-v5-1280x800.jpg',
    'store-screenshot-03-overview-v5-1280x800.jpg',
    'store-screenshot-04-settings-v5-1280x800.jpg',
  ]) {
    const file = path.join(assets,name);
    if (!fs.existsSync(file)) throw new Error(`Missing current product screenshot: ${name}`);
    const metadata = imageMetadata(file);
    if (metadata.width !== 1280 || metadata.height !== 800 || metadata.format !== 'jpeg') {
      throw new Error(`Unexpected product screenshot dimensions or format: ${name}`);
    }
  }
  console.log('Prepared localized listing text, standalone privacy page, store icon, promotional artwork and four desktop product screenshots.');
})();
