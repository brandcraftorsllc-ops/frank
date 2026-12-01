// Pixel-diff the reference screenshots against a local capture.
//   reference/screenshots/<viewport>/<name>.png  ↔  <localDir>/<viewport>-<name>.png
// Usage: node scripts/compare-screens.mjs qa/local
// Prints: file, sizes, mean channel difference (0–255), % of pixels differing by > 40.
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const REF = 'reference/screenshots';
const locDir = process.argv[2] || 'qa/local';

for (const vp of fs.readdirSync(REF)) {
  const dir = path.join(REF, vp);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.png'))) {
    const lp = path.join(locDir, `${vp}-${f}`);
    if (!fs.existsSync(lp)) { console.log(`${vp}/${f}\tMISSING`); continue; }
    const a = sharp(path.join(dir, f));
    const b = sharp(lp);
    const [ma, mb] = [await a.metadata(), await b.metadata()];
    const w = Math.min(ma.width, mb.width);
    const h = Math.min(ma.height, mb.height, 16000);
    const [ra, rb] = await Promise.all([
      a.extract({ left: 0, top: 0, width: w, height: h }).removeAlpha().raw().toBuffer(),
      b.extract({ left: 0, top: 0, width: w, height: h }).removeAlpha().raw().toBuffer(),
    ]);
    let sum = 0, big = 0;
    for (let i = 0; i < ra.length; i += 3) {
      const d = (Math.abs(ra[i] - rb[i]) + Math.abs(ra[i + 1] - rb[i + 1]) + Math.abs(ra[i + 2] - rb[i + 2])) / 3;
      sum += d;
      if (d > 40) big++;
    }
    const px = ra.length / 3;
    console.log(`${vp}/${f}\t${ma.width}x${ma.height} vs ${mb.width}x${mb.height}\t${(sum / px).toFixed(2)}\t${((big / px) * 100).toFixed(2)}%`);
  }
}
