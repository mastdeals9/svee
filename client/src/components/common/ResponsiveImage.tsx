import type { ImgHTMLAttributes } from 'react';

type ResponsiveImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'srcSet'> & {
  srcSet?: string;
};

export function ResponsiveImage({
  loading = 'lazy',
  decoding = 'async',
  srcSet,
  sizes,
  ...props
}: ResponsiveImageProps) {
  return (
    <img
      {...props}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      loading={loading}
      decoding={decoding}
      onError={(event) => {
        const fallback = '/images/categories/grains.jpg';
        if (event.currentTarget.src.endsWith(fallback)) return;
        event.currentTarget.removeAttribute('srcset');
        event.currentTarget.src = fallback;
      }}
    />
  );
}
