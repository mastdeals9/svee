import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const jpgRoot = path.join(root, 'jpg');
const publicImages = path.join(root, 'client/public/images');

const sizes = [400, 800, 1200] as const;

type Slot = {
  source: string;
  outDir: string;
  baseName: string;
  fit: 'cover' | 'inside';
  width?: number;
  height?: number;
  keepJpg?: boolean;
};

const A = 'ChatGPT Image May 22, 2026, 03_42_21 PM (1).jpg';
const B = 'ChatGPT Image May 22, 2026, 03_42_21 PM (2).jpg';
const C = 'ChatGPT Image May 22, 2026, 03_42_22 PM (4).jpg';
const D = 'ChatGPT Image May 22, 2026, 03_42_22 PM (5).jpg';
const E = 'ChatGPT Image May 22, 2026, 03_42_23 PM (6).jpg';
const F = 'ChatGPT Image May 22, 2026, 03_42_23 PM (7).jpg';
const G = 'ChatGPT Image May 22, 2026, 03_42_23 PM (8).jpg';
const H = 'ChatGPT Image May 22, 2026, 03_42_24 PM (9).jpg';
const I_ = 'ChatGPT Image May 22, 2026, 03_42_24 PM (10).jpg';
const J = 'about-team.jpg';

const slots: Slot[] = [
  { source: A, outDir: 'hero',       baseName: 'home-hero',         fit: 'cover', keepJpg: true },
  { source: C, outDir: 'hero',       baseName: 'products-hero',     fit: 'cover', keepJpg: true },
  { source: I_, outDir: 'hero',      baseName: 'hero-food',         fit: 'cover', keepJpg: true },

  { source: J, outDir: 'about',      baseName: 'sustainability',    fit: 'cover', keepJpg: true },

  { source: B, outDir: 'banners',    baseName: 'port-shipment',     fit: 'cover', keepJpg: true },
  { source: C, outDir: 'banners',    baseName: 'cta-story',         fit: 'cover', keepJpg: true },
  { source: B, outDir: 'banners',    baseName: 'cta-services',      fit: 'cover', keepJpg: true },
  { source: A, outDir: 'banners',    baseName: 'cta-trust',         fit: 'cover', keepJpg: true },
  { source: C, outDir: 'banners',    baseName: 'warehouse',         fit: 'cover', keepJpg: true },
  { source: F, outDir: 'banners',    baseName: 'rice',              fit: 'cover', keepJpg: true },
  { source: H, outDir: 'banners',    baseName: 'spices',            fit: 'cover', keepJpg: true },
  { source: E, outDir: 'banners',    baseName: 'grains',            fit: 'cover', keepJpg: true },
  { source: G, outDir: 'banners',    baseName: 'oilseeds',          fit: 'cover', keepJpg: true },

  { source: D, outDir: 'categories', baseName: 'animal-feed',       fit: 'cover', keepJpg: true },
  { source: E, outDir: 'categories', baseName: 'grains',            fit: 'cover', keepJpg: true },
  { source: F, outDir: 'categories', baseName: 'rice',              fit: 'cover', keepJpg: true },
  { source: G, outDir: 'categories', baseName: 'oilseeds',          fit: 'cover', keepJpg: true },
  { source: H, outDir: 'categories', baseName: 'spices',            fit: 'cover', keepJpg: true },
  { source: I_, outDir: 'categories', baseName: 'food-ingredients', fit: 'cover', keepJpg: true },
];

type Report = {
  slot: string;
  source: string;
  sourceBytes: number;
  outputs: { file: string; bytes: number }[];
};

async function processSlot(slot: Slot): Promise<Report> {
  const srcPath = path.join(jpgRoot, slot.source);
  const outFolder = path.join(publicImages, slot.outDir);
  await fs.mkdir(outFolder, { recursive: true });

  const srcStat = await fs.stat(srcPath);
  const outputs: { file: string; bytes: number }[] = [];

  for (const w of sizes) {
    const webpPath = path.join(outFolder, `${slot.baseName}-${w}.webp`);
    await sharp(srcPath).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(webpPath);
    outputs.push({ file: path.relative(root, webpPath), bytes: (await fs.stat(webpPath)).size });
  }

  if (slot.keepJpg) {
    const jpgPath = path.join(outFolder, `${slot.baseName}.jpg`);
    await sharp(srcPath).resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(jpgPath);
    outputs.push({ file: path.relative(root, jpgPath), bytes: (await fs.stat(jpgPath)).size });
  }

  return { slot: `${slot.outDir}/${slot.baseName}`, source: slot.source, sourceBytes: srcStat.size, outputs };
}

async function main() {
  const reports: Report[] = [];
  for (const slot of slots) {
    process.stdout.write(`→ ${slot.outDir}/${slot.baseName}  (from ${slot.source.slice(0, 40)}...)\n`);
    reports.push(await processSlot(slot));
  }

  const totalSrc = reports.reduce((s, r) => s + r.sourceBytes, 0);
  const totalOut = reports.reduce((s, r) => s + r.outputs.reduce((ss, o) => ss + o.bytes, 0), 0);

  const reportPath = path.join(root, 'docs/site-image-report.json');
  await fs.mkdir(path.dirname(reportPath), { recursive: true });
  await fs.writeFile(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), totalSourceBytes: totalSrc, totalOutputBytes: totalOut, slots: reports }, null, 2));

  console.log(`\nWrote ${reports.length} slots, ${reports.reduce((s, r) => s + r.outputs.length, 0)} files`);
  console.log(`Source total:  ${(totalSrc / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Output total:  ${(totalOut / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Report:        ${path.relative(root, reportPath)}`);
}

main().catch(err => { console.error(err); process.exit(1); });
