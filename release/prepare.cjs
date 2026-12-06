// Prepare store artwork and plain text descriptions from the authored sources.
// Development only: npm install --no-save --package-lock=false sharp
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const here = __dirname;
const write = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, value); };
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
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
    ['promo-small-v4-440x280.jpg',440,280],
    ['promo-marquee-v4-1400x560.jpg',1400,560],
  ]) {
    const file = path.join(assets,name);
    if (!fs.existsSync(file)) throw new Error(`Missing current promotional artwork: ${name}`);
    const metadata = await sharp(file).metadata();
    if (metadata.width !== width || metadata.height !== height || !['jpeg','jpg'].includes(metadata.format)) {
      throw new Error(`Unexpected promotional artwork dimensions or format: ${name}`);
    }
  }
  console.log('Prepared listing text, standalone privacy page and store icon; current promotional artwork is preserved.');
})();
