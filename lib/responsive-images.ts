import manifest from '@/.generated/responsive-images.json';

export type ResponsivePhoto = {
  src: string;
  width?: number;
  height?: number;
  srcSet?: string;
};

export function responsivePhoto(src: string): ResponsivePhoto {
  return (manifest as Record<string, ResponsivePhoto>)[src] ?? { src };
}
