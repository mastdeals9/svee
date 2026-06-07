import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { categories } from '../client/src/data/categories';
import { products } from '../client/src/data/products';
import { productLandings } from '../client/src/data/product-landings';
import { categoryPathMap } from '../client/src/pages/Products';

const SITE = 'https://www.sveeint.com';
const LASTMOD = new Date().toISOString().slice(0, 10);

const slugForCategory = (catId: string) =>
  categoryPathMap[catId] ?? categories.find(c => c.id === catId)?.slug ?? catId;

type Entry = {
  loc: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
};

const corePages: Entry[] = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/about', changefreq: 'monthly', priority: '0.8' },
  { loc: '/profile', changefreq: 'monthly', priority: '0.7' },
  { loc: '/services', changefreq: 'monthly', priority: '0.7' },
  { loc: '/import-support', changefreq: 'monthly', priority: '0.7' },
  { loc: '/contact', changefreq: 'monthly', priority: '0.7' },
  { loc: '/products', changefreq: 'weekly', priority: '0.9' },
];

const categoryPages: Entry[] = categories.map(cat => ({
  loc: `/products/${slugForCategory(cat.id)}`,
  changefreq: 'weekly',
  priority: '0.8',
}));

const landingPages: Entry[] = productLandings.map(landing => ({
  loc: `/products/${landing.slug}`,
  changefreq: 'monthly',
  priority: '0.9',
}));

const detailPages: Entry[] = products.map(product => ({
  loc: `/products/${slugForCategory(product.categoryId)}/${product.id}`,
  changefreq: 'monthly',
  priority: product.featured ? '0.8' : '0.7',
}));

const allEntries: Entry[] = [
  ...corePages,
  ...categoryPages,
  ...landingPages,
  ...detailPages,
];

const seen = new Set<string>();
const unique = allEntries.filter(entry => {
  if (seen.has(entry.loc)) return false;
  seen.add(entry.loc);
  return true;
});

const urlBlock = (entry: Entry) => `  <url>
    <loc>${SITE}${entry.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
    <xhtml:link rel="alternate" hreflang="id-ID" href="${SITE}${entry.loc}" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${entry.loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${entry.loc}" />
  </url>`;

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${unique.map(urlBlock).join('\n')}
</urlset>
`;

const target = resolve(import.meta.dirname, '..', 'client', 'public', 'sitemap.xml');
writeFileSync(target, xml, 'utf8');
console.log(`Wrote ${unique.length} URLs to ${target}`);
