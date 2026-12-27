"use client";

import { useState } from "react";
import Image from "next/image";
import { ArticleCover } from "@/components/article-cover";

interface CoverImageProps {
  src: string | null;
  alt: string;
  title: string;
  tags?: string[];
  sizes: string;
  priority?: boolean;
}

/** Article cover in 16:9. Falls back to the generated cover when there is no image or it fails to load. */
export function CoverImage({ src, alt, title, tags, sizes, priority }: CoverImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (!src || failedSrc === src) return <ArticleCover title={title} tags={tags} />;

  return (
    <div className="relative aspect-[16/9] w-full bg-surface">
      <Image
        // The image may already have failed before React attached onError.
        ref={(img) => {
          if (img?.complete && img.naturalWidth === 0) setFailedSrc(src);
        }}
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={sizes}
        priority={priority}
        onError={() => setFailedSrc(src)}
      />
    </div>
  );
}
