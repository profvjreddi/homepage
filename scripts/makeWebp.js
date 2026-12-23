#!/usr/bin/env node
/**
 * Make a WebP copy of every PNG and JPEG in public/images/blog.
 *
 * Blog pages serve the WebP through <picture> and keep the original as the
 * fallback and as the social-media preview image, so the originals never need
 * editing. Runs in dev and build; skips images whose WebP is already newer.
 * Images wider than MAX_WIDTH are scaled down, since the blog column is narrower.
 * Also records every image's width and height in src/data/blogImageSizes.json,
 * so blog pages can reserve each image's space before it loads.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'public/images/blog');
const SIZES = path.join(ROOT, 'src/data/blogImageSizes.json');
const MAX_WIDTH = 1600;
const QUALITY = 80;

let made = 0;
let before = 0;
let after = 0;
for (const name of fs.readdirSync(DIR)) {
  if (!/\.(png|jpe?g)$/i.test(name)) continue;
  const src = path.join(DIR, name);
  const out = src.replace(/\.(png|jpe?g)$/i, '.webp');
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
  await sharp(src).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(out);
  before += fs.statSync(src).size;
  after += fs.statSync(out).size;
  made += 1;
}
const sizes = {};
for (const name of fs.readdirSync(DIR).sort()) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(name)) continue;
  const { width, height } = await sharp(path.join(DIR, name)).metadata();
  if (width && height) sizes[`/images/blog/${name}`] = [width, height];
}
const json = JSON.stringify(sizes, null, 1) + '\n';
if (!fs.existsSync(SIZES) || fs.readFileSync(SIZES, 'utf8') !== json) fs.writeFileSync(SIZES, json);

if (made) {
  const mb = (n) => (n / 1024 / 1024).toFixed(1);
  console.log(`WebP: made ${made} image${made === 1 ? '' : 's'}, ${mb(before)} MB -> ${mb(after)} MB`);
}
