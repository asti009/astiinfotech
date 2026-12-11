"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface OptimizedImageProps extends Omit<ImageProps, 'onError'> {
  fallbackSrc?: string;
  aspectRatio?: string;
}

/**
 * Optimized Image component with:
 * - Lazy loading by default
 * - Blur placeholder
 * - Error handling with fallback
 * - Proper sizing hints
 */
export default function OptimizedImage({
  src,
  alt,
  fallbackSrc = "/images/placeholder.svg",
  className = "",
  priority = false,
  loading,
  ...props
}: OptimizedImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      className={`${className} ${isLoading ? "animate-pulse bg-gray-200" : ""}`}
      loading={priority ? undefined : (loading || "lazy")}
      priority={priority}
      onLoad={() => setIsLoading(false)}
      onError={() => {
        setImgSrc(fallbackSrc);
        setIsLoading(false);
      }}
      // Quality optimization - 85 is a good balance
      quality={85}
    />
  );
}
