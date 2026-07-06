// Convert project photos (+ about) to WebP for lighter payloads.
// Company logos are intentionally left as PNG (small + transparency; handled
// separately in the #sirketler step).
//
// Usage: node scripts/convert-images.mjs
// - quality ~80, downscale to max width 2000 (never upscale)
// - writes <name>.webp, then removes the source PNG for converted photos

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "images");

// Logos to KEEP as PNG (lowercased basenames without extension).
const LOGOS = new Set([
  "ekolmuhendislik",
  "3cenerji",
  "derinyapienerji",
  "fatges",
  "ariges",
  "singes",
  "nezges",
  "cemges",
  "cenges",
  "cerges",
]);

const MAX_WIDTH = 2000;
const QUALITY = 80;

const files = fs
  .readdirSync(dir)
  .filter((f) => /\.(png|jpe?g)$/i.test(f))
  .filter((f) => !LOGOS.has(f.replace(/\.(png|jpe?g)$/i, "").toLowerCase()));

let before = 0;
let after = 0;
const converted = [];

for (const f of files) {
  const src = path.join(dir, f);
  const out = path.join(dir, f.replace(/\.(png|jpe?g)$/i, ".webp"));
  const srcSize = fs.statSync(src).size;
  before += srcSize;

  const meta = await sharp(src).metadata();
  await sharp(src)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out);

  const outSize = fs.statSync(out).size;
  after += outSize;
  fs.unlinkSync(src); // remove source PNG so deploy only carries WebP
  converted.push({ f, w: meta.width, srcSize, outSize });
}

const mb = (n) => (n / 1024 / 1024).toFixed(2) + "MB";
console.log(`Converted ${converted.length} photos to WebP.`);
console.log(`Total: ${mb(before)} -> ${mb(after)}`);
for (const c of converted) {
  console.log(
    `  ${c.f}  (${c.w}px)  ${(c.srcSize / 1024).toFixed(0)}KB -> ${(
      c.outSize / 1024
    ).toFixed(0)}KB`,
  );
}
