
"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ product }) {
  const images = product.images?.length
    ? product.images
    : [product.image];

  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="w-full">
      {/* Main Product Image */}
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F7F6F2]">
        {activeImage && (
          <Image
            src={activeImage}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-10 transition-transform duration-500 hover:scale-105"
          />
        )}
      </div>

      {/* Small Product Images */}
      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(image)}
              className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-[#F7F6F2] ${
                activeImage === image
                  ? "border-[#064333]"
                  : "border-transparent"
              }`}
            >
              <Image
                src={image}
                alt={`${product.name} ${index + 1}`}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
