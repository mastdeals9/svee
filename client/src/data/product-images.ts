import { contentImages, categoryImages } from '@/data/media';
import { generatedProductImages, type GeneratedProductImage } from '@/data/generated/product-images';
import type { Product } from '@shared/schema';

export type ProductImage = GeneratedProductImage & {
  src: string;
  srcSet: string;
  sizes: string;
  isFallback: boolean;
};

const fallbackImageByCategory: Record<string, string> = {
  'animal-feed': contentImages.product2,
  grains: contentImages.product2,
  rice: contentImages.banner2,
  oilseeds: contentImages.product3,
  pulses: contentImages.banner1,
  'specialty-flours': contentImages.product2,
  spices: contentImages.product1,
  'food-ingredients': contentImages.banner3,
  'edible-oils': contentImages.product3,
  fertilizer: contentImages.banner2,
};

export function getProductImage(product: Product): ProductImage {
  const image = generatedProductImages[product.id];

  if (image) {
    return {
      ...image,
      src: image.src800,
      srcSet: `${image.src400} 400w, ${image.src800} 800w, ${image.src1200} 1200w`,
      sizes: '(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw',
      isFallback: false,
    };
  }

  const fallback = fallbackImageByCategory[product.categoryId] ?? contentImages.product2;
  return {
    alt: `${product.name.en} commodity image`,
    categoryId: product.categoryId,
    src: fallback,
    src400: fallback,
    src800: fallback,
    src1200: fallback,
    srcSet: '',
    sizes: '100vw',
    width: 1200,
    height: 800,
    source: fallback,
    matchMethod: 'keyword',
    score: 0,
    isFallback: true,
  };
}

export function getCategoryImage(categoryId: string) {
  const productImage = Object.values(generatedProductImages).find(image => image.categoryId === categoryId);
  return productImage?.src800 ?? fallbackImageByCategory[categoryId] ?? categoryImages[categoryId] ?? contentImages.product2;
}

export function productImageUrl(product: Product, width: 400 | 800 | 1200 = 1200) {
  const image = getProductImage(product);
  return width === 400 ? image.src400 : width === 800 ? image.src800 : image.src1200;
}
