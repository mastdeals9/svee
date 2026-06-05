// ─────────────────────────────────────────────────────────────────────────────
// SITE IMAGES — local images live in client/public/images/
//
// Each slot below points to a real file on disk. WebP responsive variants
// (400/800/1200) are co-located next to the .jpg fallback and consumed via
// the responsiveSet() helper for use with <picture> / srcSet.
// ─────────────────────────────────────────────────────────────────────────────

export const heroImages = {
  main:      '/images/hero/home-hero.jpg',
  secondary: '/images/hero/products-hero.jpg',
  tertiary:  '/images/hero/home-hero.jpg',
  contact:   '/images/banners/port-shipment.jpg',
  about:     '/images/hero/about-hero.jpg',
  food:      '/images/hero/hero-food.jpg',
};

export const sectionBackgrounds = {
  trust:     '/images/banners/cta-trust.jpg',
  services:  '/images/banners/cta-services.jpg',
  story:     '/images/banners/cta-story.jpg',
  port:      '/images/banners/port-shipment.jpg',
  warehouse: '/images/banners/warehouse.jpg',
};

export const contentImages = {
  about:         '/images/about/sustainability.jpg',
  sustainability:'/images/about/sustainability.jpg',
  product1:      '/images/categories/spices.jpg',
  product2:      '/images/categories/grains.jpg',
  product3:      '/images/categories/oilseeds.jpg',
  banner1:       '/images/banners/spices.jpg',
  banner2:       '/images/banners/rice.jpg',
  banner3:       '/images/categories/food-ingredients.jpg',
};

export const categoryImages: Record<string, string> = {
  'animal-feed':      '/images/categories/animal-feed.jpg',
  'grains':           '/images/categories/grains.jpg',
  'rice':             '/images/categories/rice.jpg',
  'oilseeds':         '/images/categories/oilseeds.jpg',
  'pulses':           '/images/categories/oilseeds.jpg', // placeholder — awaiting dedicated pulses imagery
  'specialty-flours': '/images/categories/food-ingredients.jpg',
  'spices':           '/images/categories/spices.jpg',
  'food-ingredients': '/images/categories/food-ingredients.jpg',
  'edible-oils':      '/images/categories/food-ingredients.jpg',
  'fertilizer':       '/images/categories/grains.jpg',
};

// SEO-friendly alt text for each site image slot.
export const imageAlts: Record<string, string> = {
  '/images/hero/home-hero.jpg':           'Global commodity sourcing and trading services — spices and grains with shipping port in background',
  '/images/hero/products-hero.jpg':       'Agro commodity product range sourced from India for export to Indonesia',
  '/images/hero/hero-food.jpg':           'Food ingredients and sweeteners for Indonesian food manufacturers',
  '/images/hero/about-hero.jpg':          'PT Svee International — agro commodity sourcing partner',
  '/images/about/sustainability.jpg':     'Responsible sourcing and sustainable agriculture — hand holding soil and seedling',
  '/images/banners/port-shipment.jpg':    'Container ship at port — global logistics and export shipment',
  '/images/banners/cta-trust.jpg':        'Trusted agro commodity sourcing from India to Indonesia',
  '/images/banners/cta-services.jpg':     'Export, import and logistics services for agro commodities',
  '/images/banners/cta-story.jpg':        'Wide range of grains, spices and pulses sourced from India',
  '/images/banners/warehouse.jpg':        'Agro commodity sourcing and warehousing across categories',
  '/images/banners/rice.jpg':             'Rice and milled products for export to Indonesia',
  '/images/banners/spices.jpg':           'Indian spices for food manufacturers and importers in Indonesia',
  '/images/banners/grains.jpg':           'Grains and corn products sourced from India',
  '/images/banners/oilseeds.jpg':         'Oilseeds and kernels — peanuts, sesame, soybeans, sunflower',
  '/images/categories/animal-feed.jpg':   'Animal feed ingredients sourced from India',
  '/images/categories/grains.jpg':        'Grains and corn products for export to Indonesia',
  '/images/categories/rice.jpg':          'Rice and milled products for export to Indonesia',
  '/images/categories/oilseeds.jpg':      'Oilseeds and kernels for oil extraction and food processing',
  '/images/categories/spices.jpg':        'Indian spices — red chilli, turmeric, coriander, pepper, fenugreek',
  '/images/categories/food-ingredients.jpg': 'Food ingredients and sweeteners — flour, liquid glucose, rice and corn',
};

export function imageAlt(path: string, fallback = ''): string {
  return imageAlts[path] ?? fallback;
}

// Build a responsive srcSet (WebP) for any /images/<dir>/<name>.jpg slot.
// Expects sibling files <name>-400.webp, <name>-800.webp, <name>-1200.webp.
export function responsiveSet(path: string): { srcSet: string; sizes: string } {
  const base = path.replace(/\.jpe?g$/i, '');
  return {
    srcSet: `${base}-400.webp 400w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`,
    sizes: '(min-width: 1280px) 1200px, (min-width: 768px) 800px, 100vw',
  };
}
