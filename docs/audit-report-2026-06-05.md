# PT Svee International Code Audit - 2026-06-05

## Baseline Verification

- `npm ci`: passed; dependencies were not present initially.
- `npm run check`: passed after dependency install.
- `npm run build`: passed after dependency install.
- Build warning: main JS chunk is 557.35 kB minified / 151.22 kB gzip, above Vite's 500 kB warning threshold.
- Build warning: Browserslist data is stale.
- Build warning: one PostCSS plugin does not pass the `from` option.

## Findings Before Changes

1. Broken imports: no TypeScript import failures found.
2. Unused components: many generated `client/src/components/ui/*` shadcn components are present but unused by the visible app. They are not user-facing defects, but they add maintenance noise.
3. Unused images: several `jpg/` product images are not referenced by current code because product pages use generic category imagery.
4. Unused CSS: no automated purge failure found, but CSS bundle is 92.77 kB minified and includes broad app/component styles.
5. Dead routes: `/services` and `/import-support` both render the same Services page intentionally; category slugs route through a dynamic router. No hard-dead route found.
6. Console errors: no client `console.*` calls found. Server dev logging exists in `server/vite.ts`.
7. TypeScript errors: none after dependencies were installed.
8. Performance bottlenecks:
   - No route-level code splitting.
   - Generic full-size JPGs are used directly in several places.
   - Product imagery has no WebP variants, `srcset`, or centralized dimensions.
   - Hero image preload is static and not aligned with generated responsive image data.
9. SEO issues:
   - Product detail pages only inject breadcrumb schema, not Product schema or FAQ schema.
   - Global schema is present in `index.html`, but app-level route metadata is inconsistent.
   - Product/card imagery is generic, reducing rich-result and AI-search relevance.
   - Canonical route updates are handled per page, but Open Graph/Twitter image updates are incomplete.
10. Mobile responsiveness issues:
   - Most layouts are responsive, but product specification rows use fixed two-column grids that can get tight on narrow screens.
   - Some long bilingual product names can create cramped button/card layouts.
11. Accessibility issues:
   - Several icon-only/decorative SVG areas lack explicit semantics.
   - Some linked card patterns rely on nested interactive elements or generic labels.
   - Image dimensions are missing, which contributes to layout shift.
12. Missing alt text:
   - Product images have alt text, but several decorative hero/about images use empty alt without `aria-hidden`.
   - Background images cannot provide alt text.
13. Broken internal links:
   - No broken static internal route found from source inspection.
   - Product detail paths correctly resolve through `categoryPathMap`.
14. Duplicate content:
   - Product image maps are duplicated in `Products.tsx`, `ProductDetail.tsx`, and `ProductLanding.tsx`.
   - Some English/Indonesian content repeats generic sourcing disclaimers heavily.
15. Security concerns:
   - External WhatsApp links use `rel="noopener noreferrer"` where opened in new tabs.
   - No dangerous HTML injection found in reviewed app code.
   - Public contact/WhatsApp flows do not expose secrets.

## Product/Image Baseline

- Product records: 51.
- Source JPG product images found: 48 usable image files.
- Existing product pages use generic category images instead of the product-specific JPG folder.
- Declared category count mismatch: `animal-feed` declares 9 products, but the data file contains 8.

## Planned Fix Areas

- Generate product-image mapping and responsive WebP assets from `/jpg`.
- Centralize product image lookup and fallback handling.
- Replace generic product/category image maps on product surfaces.
- Add route-level lazy loading and manual chunks for better bundle output.
- Add Product, FAQ, Breadcrumb, Website, Organization, LocalBusiness, Open Graph, Twitter, and canonical route metadata helpers.
- Improve Indonesian wording where it mixes English or reads too literally.
- Add responsive image attributes, lazy loading defaults, and hero-only eager/preload handling.
