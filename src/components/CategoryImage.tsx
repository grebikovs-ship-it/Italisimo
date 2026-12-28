"use client";

import Image from "next/image";
import { useState } from "react";

export function CategoryImage({
  src,
  alt,
  className,
  sizes,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div className={`relative overflow-hidden bg-card-alt ${className ?? ""}`}>
      {showImage ? (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-card-alt">
          <span className="px-1 text-center font-serif text-xs tracking-wide text-gold/80 sm:text-sm">
            Italissimo
          </span>
        </div>
      )}
    </div>
  );
}
