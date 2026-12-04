import type { ImgHTMLAttributes } from 'react';
import { responsivePhoto } from '@/lib/responsive-images';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string;
  alt: string;
  fill?: boolean;
};

/** Static-host responsive photography; direct img preserves existing crop/animation selectors. */
export function ResponsiveImage({ src, alt, fill, style, loading = 'lazy', ...props }: Props) {
  return (
    <img
      {...responsivePhoto(src)}
      {...props}
      alt={alt}
      loading={loading}
      decoding="async"
      style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%', ...style } : style}
    />
  );
}
