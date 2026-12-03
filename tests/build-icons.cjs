const path = require('node:path');
const fs = require('node:fs/promises');
// Optional development dependency: npm install --no-save --package-lock=false sharp
const sharp = require('sharp');
(async () => {
  const directory = path.resolve(__dirname, '../icons'); await fs.mkdir(directory, { recursive: true });
  const mark = await fs.readFile(path.resolve(directory, '../release/artwork/imageseec-mark.png'));
  for (const size of [16, 32, 48, 128]) {
    const visible = size === 128 ? 96 : size - 2;
    const padding = (size - visible) / 2;
    await sharp(mark).trim().resize(visible, visible, { fit: 'contain', background: '#0000' })
      .extend({ top: padding, bottom: padding, left: padding, right: padding, background: '#0000' })
      .png().toFile(path.join(directory, `${size}.png`));
  }
  console.log('Generated extension icons');
})();
