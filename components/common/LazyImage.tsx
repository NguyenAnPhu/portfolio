"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

import IMAGES from "@/assets/images";

interface LazyImageProps extends Omit<ImageProps, "onLoadingComplete"> {
  alt: string;
}

function LoadingPlaceholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-muted/40">
      <Image
        src={IMAGES.loading}
        alt=""
        width={40}
        height={40}
        className="object-contain opacity-80"
        unoptimized
      />
    </div>
  );
}

export function LazyImage({ alt, src, className = "", fill, ...props }: LazyImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  const imageNode = (
    <Image
      {...props}
      fill={fill}
      src={src}
      alt={alt}
      placeholder="empty"
      loading="lazy"
      onLoad={() => setIsLoading(false)}
      className={`transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"} ${className}`}
    />
  );

  if (fill) {
    return (
      <>
        {imageNode}
        {isLoading && <LoadingPlaceholder />}
      </>
    );
  }

  return (
    <div className="relative h-full w-full">
      {imageNode}
      {isLoading && <LoadingPlaceholder />}
    </div>
  );
}
