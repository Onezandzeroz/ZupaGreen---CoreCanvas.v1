'use client';

import { AccessibleImage } from '@/components/AccessibleImage';
import { getStrapiImageUrl, getStrapiImageAlt, StrapiImage } from '@/lib/strapi';

interface StrapiImageProps {
  image?: StrapiImage;
  fallbackAlt?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  loading?: 'lazy' | 'eager';
  placeholder?: 'blur' | 'empty';
  sizes?: string;
  quality?: number;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  aspectRatio?: string;
  showFallback?: boolean;
  fallbackText?: string;
}

export const StrapiImage: React.FC<StrapiImageProps> = ({
  image,
  fallbackAlt = '',
  width,
  height,
  fill,
  className = '',
  priority = false,
  loading = 'lazy',
  placeholder = 'empty',
  sizes,
  quality = 75,
  objectFit = 'cover',
  aspectRatio,
  showFallback = true,
  fallbackText = 'Billede kommer snart',
}) => {
  const imageUrl = getStrapiImageUrl(image);
  const imageAlt = getStrapiImageAlt(image, fallbackAlt);

  // If no image URL and we should show fallback, return fallback UI
  if (!imageUrl && showFallback) {
    return (
      <div 
        className={`bg-muted border border-border rounded-lg flex items-center justify-center ${fill ? 'absolute inset-0' : ''} ${className}`}
        style={fill ? {} : { width, height, aspectRatio }}
        role="img"
        aria-label={fallbackAlt}
      >
        <div className="text-center p-4">
          <div className="text-4xl mb-2">🖼️</div>
          <p className="text-sm text-muted-foreground">{fallbackText}</p>
        </div>
      </div>
    );
  }

  // If no image URL and we shouldn't show fallback, return null
  if (!imageUrl) {
    return null;
  }

  // Combine custom className with object-fit class
  const imageClassName = `${className} ${objectFit !== 'none' ? `object-${objectFit}` : ''}`.trim();

  return (
    <AccessibleImage
      src={imageUrl}
      alt={imageAlt}
      width={width}
      height={height}
      fill={fill}
      className={imageClassName}
      priority={priority}
      loading={loading}
      placeholder={placeholder}
      sizes={sizes}
      quality={quality}
    />
  );
};

export default StrapiImage;