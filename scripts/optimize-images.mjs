// Converts the original reference PNGs (reference/assets/images) into
// self-hosted WebP variants in public/images: <name>-640.webp and <name>-1280.webp
// (capped at the source width). Run with: npm run images
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = 'reference/assets/images';
const OUT = 'public/images';
const WIDTHS = [640, 1280];

fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const file of fs.readdirSync(SRC).filter(f => f.endsWith('.png'))) {
  const name = path.basename(file, '.png');
  const img = sharp(path.join(SRC, file));
  const meta = await img.metadata();
  manifest[name] = { width: meta.width, height: meta.height };
  for (const w of WIDTHS) {
    const width = Math.min(w, meta.width);
    await sharp(path.join(SRC, file))
      .resize({ width })
      .webp({ quality: 80 })
      .toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  console.log(name, meta.width + 'x' + meta.height);
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));

// favicon
await sharp('reference/assets/logos/favicon-logo.png').resize(180, 180, { fit: 'inside' }).png().toFile('public/icons/favicon-180.png');
await sharp('reference/assets/logos/favicon-logo.png').resize(32, 32, { fit: 'inside' }).png().toFile('public/icons/favicon-32.png');
// social share image (from hero)
await sharp(path.join(SRC, 'hero.png')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('public/images/og-image.jpg');
console.log('done');
