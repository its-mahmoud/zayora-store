"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductImagesProps {
  mainImage: string;
  thumbnails: string[];
  productName: string;
}

export default function ProductImages({ mainImage, thumbnails, productName }: ProductImagesProps) {
  const [selectedImage, setSelectedImage] = useState(mainImage);

  return (
    <div className="order-1 lg:order-2 space-y-4">
      <div className="aspect-square overflow-hidden rounded-2xl bg-brand-cream border border-brand-olive/5 shadow-sm">
        <div
          className="h-full w-full bg-cover bg-center transition-all duration-500"
          style={{ backgroundImage: `url('${selectedImage}')` }}
          role="img"
          aria-label={productName}
        ></div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <button
          onClick={() => setSelectedImage(mainImage)}
          className={`aspect-square rounded-lg bg-cover bg-center transition-all ${
            selectedImage === mainImage ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'
          }`}
          style={{ backgroundImage: `url('${mainImage}')` }}
          aria-label="Main product view"
        ></button>
        {thumbnails.map((thumb, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(thumb)}
            className={`aspect-square rounded-lg bg-cover bg-center transition-all ${
              selectedImage === thumb ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'
            }`}
            style={{ backgroundImage: `url('${thumb}')` }}
            aria-label={`Product view ${index + 2}`}
          ></button>
        ))}
        <button className="flex items-center justify-center aspect-square rounded-lg bg-brand-olive/5 text-brand-olive cursor-pointer hover:bg-brand-olive/10">
          <span className="material-symbols-outlined">play_circle</span>
        </button>
      </div>
    </div>
  );
}