import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { products } from '../client/src/data/products';
import { categories } from '../client/src/data/categories';

const root = process.cwd();
const jpgRoot = path.join(root, 'jpg');
const publicOutput = path.join(root, 'client/public/images/products');
const generatedDir = path.join(root, 'client/src/data/generated');
const reportPath = path.join(root, 'docs/product-image-report.json');
const outputTsPath = path.join(generatedDir, 'product-images.ts');
const sizes = [400, 800, 1200] as const;

type SourceImage = {
  absolutePath: string;
  relativePath: string;
  categoryName: string;
  fileName: string;
  normalizedName: string;
  tokens: Set<string>;
};

type Match = {
  productId: string;
  productName: string;
  categoryId: string;
  imagePath: string;
  method: 'exact' | 'fuzzy' | 'keyword';
  score: number;
};

const categoryNamesById = Object.fromEntries(categories.map(category => [category.id, category.name.en]));
const categoryAliases: Record<string, string[]> = {
  'animal-feed': ['animal feed ingredients', 'feed'],
  grains: ['grains corn products', 'grains', 'corn products'],
  rice: ['rice milled products', 'rice'],
  oilseeds: ['oilseeds kernels', 'oilseeds'],
  pulses: ['pulses beans', 'pulses'],
  'specialty-flours': ['specialty grain flours', 'flours'],
  spices: ['spices'],
  'food-ingredients': ['food ingredients sweeteners', 'food ingredients'],
  'edible-oils': ['edible oils'],
  fertilizer: ['fertilizers', 'fertilizer'],
};

const synonymGroups = [
  ['soybean', 'soyabean', 'soyameal', 'sbm'],
  ['groundnut', 'peanut', 'peanuts', 'hps'],
  ['maize', 'corn'],
  ['rapeseed', 'canola', 'mustard'],
  ['chickpeas', 'kabuli', 'chana'],
  ['moong', 'mung'],
  ['lentils', 'masoor'],
  ['pigeon', 'toor'],
  ['gram', 'besan', 'chana'],
  ['cumin', 'jeera'],
  ['fennel', 'saunf'],
  ['chilli', 'chili'],
  ['dap', '18', '46'],
  ['npk', 'complex'],
  ['urea', '46n'],
  ['ddgs', 'distillers', 'solubles'],
  ['doc', 'deoiled'],
  ['rbd', 'palm'],
];

const stopWords = new Set([
  'and', 'with', 'from', 'india', 'indian', 'vietnam', 'grade', 'food', 'for', 'the',
  'products', 'product', 'ingredients', 'ingredient', 'seeds', 'seed', 'meal', 'flour',
  'oil', 'oils', 'beans', 'bean', 'kernels', 'kernel', 'complex', 'dried', 'grains',
]);

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[—–]/g, ' ')
    .replace(/[%()/_.,-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(value: string) {
  const normalized = normalize(value);
  const rawTokens = normalized.split(' ').filter(Boolean);
  const expanded = new Set(rawTokens);
  for (const token of rawTokens) {
    const group = synonymGroups.find(items => items.includes(token));
    if (group) group.forEach(alias => expanded.add(alias));
  }
  return new Set([...expanded].filter(token => token.length > 1 && !stopWords.has(token)));
}

function cleanName(value: string) {
  return normalize(value)
    .replace(/\bfrom india\b/g, '')
    .replace(/\bindia\b/g, '')
    .replace(/\bvietnam\b/g, '')
    .replace(/\bfood grade\b/g, 'food')
    .replace(/\s+/g, ' ')
    .trim();
}

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(async entry => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    if (/\.(jpe?g)$/i.test(entry.name)) return [fullPath];
    return [];
  }));
  return files.flat();
}

function scoreProductImage(product: typeof products[number], image: SourceImage) {
  const productName = product.name.en;
  const productClean = cleanName(productName);
  const imageClean = cleanName(image.fileName.replace(/\.[^.]+$/, ''));
  const categoryOptions = categoryAliases[product.categoryId] ?? [categoryNamesById[product.categoryId] ?? product.categoryId];
  const categoryMatch = categoryOptions.some(alias => normalize(image.categoryName).includes(normalize(alias)));

  let score = categoryMatch ? 25 : -20;
  let method: Match['method'] = 'keyword';

  if (productClean === imageClean || imageClean.includes(productClean) || productClean.includes(imageClean)) {
    score += 85;
    method = 'exact';
  }

  const productTokens = tokenize(productName);
  const imageTokens = image.tokens;
  const hits = [...productTokens].filter(token => imageTokens.has(token));
  const misses = [...productTokens].filter(token => !imageTokens.has(token));
  const coverage = productTokens.size ? hits.length / productTokens.size : 0;

  score += Math.round(coverage * 65);
  score -= misses.length * 4;

  if (coverage >= 0.7 && method !== 'exact') method = 'fuzzy';
  if (hits.length >= 2 && method === 'keyword') score += 12;
  if (product.id.includes('food') && imageClean.includes('food')) score += 40;
  if (product.id.includes('food') && !imageClean.includes('food')) score -= 25;
  if (!product.id.includes('food') && imageClean.includes('food')) score -= 20;
  if (product.id.includes('feed') && imageClean.includes('feed')) score += 18;
  if (!product.id.includes('feed') && imageClean.includes('feed')) score -= 12;

  return { score, method };
}

function pickMatches(images: SourceImage[]) {
  const matches: Match[] = [];

  for (const product of products) {
    const ranked = images
      .map(image => ({ image, ...scoreProductImage(product, image) }))
      .sort((a, b) => b.score - a.score);
    const best = ranked[0];

    if (best && best.score >= 55) {
      matches.push({
        productId: product.id,
        productName: product.name.en,
        categoryId: product.categoryId,
        imagePath: best.image.relativePath,
        method: best.method,
        score: best.score,
      });
    }
  }

  return matches;
}

function toPublicPath(fileName: string) {
  return `/images/products/${fileName}`;
}

function tsString(value: unknown) {
  return JSON.stringify(value, null, 2);
}

async function main() {
  await fs.mkdir(publicOutput, { recursive: true });
  await fs.mkdir(generatedDir, { recursive: true });

  const imageFiles = await walk(jpgRoot);
  const images: SourceImage[] = imageFiles.map(absolutePath => {
    const relativePath = path.relative(root, absolutePath);
    const fileName = path.basename(absolutePath);
    return {
      absolutePath,
      relativePath,
      fileName,
      categoryName: path.basename(path.dirname(absolutePath)),
      normalizedName: cleanName(fileName.replace(/\.[^.]+$/, '')),
      tokens: tokenize(`${fileName} ${path.basename(path.dirname(absolutePath))}`),
    };
  });

  const matches = pickMatches(images);
  const matchedByProduct = new Map(matches.map(match => [match.productId, match]));
  const matchedImagePaths = new Set(matches.map(match => match.imagePath));
  const imageData: Record<string, {
    alt: string;
    categoryId: string;
    src400: string;
    src800: string;
    src1200: string;
    width: number;
    height: number;
    source: string;
    matchMethod: Match['method'];
    score: number;
  }> = {};

  for (const match of matches) {
    const product = products.find(item => item.id === match.productId);
    const image = images.find(item => item.relativePath === match.imagePath);
    if (!product || !image) continue;

    let width = 1200;
    let height = 900;

    for (const size of sizes) {
      const outputName = `${product.id}-${size}.webp`;
      const outputPath = path.join(publicOutput, outputName);
      const result = await sharp(image.absolutePath)
        .rotate()
        .resize({ width: size, withoutEnlargement: true })
        .webp({ quality: size === 400 ? 78 : 82, effort: 5 })
        .toFile(outputPath);

      if (size === 1200) {
        width = result.width;
        height = result.height;
      }
    }

    imageData[product.id] = {
      alt: `${product.name.en} supplied for Indonesian commodity buyers`,
      categoryId: product.categoryId,
      src400: toPublicPath(`${product.id}-400.webp`),
      src800: toPublicPath(`${product.id}-800.webp`),
      src1200: toPublicPath(`${product.id}-1200.webp`),
      width,
      height,
      source: match.imagePath,
      matchMethod: match.method,
      score: match.score,
    };
  }

  const unmatchedProducts = products
    .filter(product => !matchedByProduct.has(product.id))
    .map(product => ({ id: product.id, name: product.name.en, categoryId: product.categoryId }));

  const unusedImages = images
    .filter(image => !matchedImagePaths.has(image.relativePath))
    .map(image => image.relativePath)
    .sort();

  const report = {
    generatedAt: '2026-06-05',
    totalProducts: products.length,
    sourceImages: images.length,
    matchedProducts: matches.length,
    unmatchedProducts,
    unusedImages,
    matches: matches.sort((a, b) => a.productId.localeCompare(b.productId)),
  };

  const ts = `// Generated by scripts/generate-product-images.ts. Do not edit manually.\n\n` +
    `export type GeneratedProductImage = {\n` +
    `  alt: string;\n` +
    `  categoryId: string;\n` +
    `  src400: string;\n` +
    `  src800: string;\n` +
    `  src1200: string;\n` +
    `  width: number;\n` +
    `  height: number;\n` +
    `  source: string;\n` +
    `  matchMethod: 'exact' | 'fuzzy' | 'keyword';\n` +
    `  score: number;\n` +
    `};\n\n` +
    `export const generatedProductImages: Record<string, GeneratedProductImage> = ${tsString(imageData)};\n`;

  await fs.writeFile(outputTsPath, ts);
  await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);

  console.log(`Matched ${matches.length}/${products.length} products.`);
  console.log(`Generated ${matches.length * sizes.length} WebP files.`);
  if (unmatchedProducts.length) {
    console.log(`Unmatched products: ${unmatchedProducts.map(product => product.id).join(', ')}`);
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
