import React, { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  discountPercentage: number;
}

const ProductGallery = ({ images, productName, discountPercentage }: ProductGalleryProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-xl border bg-white">
        <img 
          src={images[currentImage]} 
          alt={productName} 
          className="h-full w-full object-cover object-center"
        />
        
        {/* Navigation arrows */}
        <button 
          onClick={prevImage}
          className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/70 flex items-center justify-center shadow hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5 text-purple-900" />
        </button>
        <button 
          onClick={nextImage}
          className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/70 flex items-center justify-center shadow hover:bg-white"
        >
          <ChevronRight className="h-5 w-5 text-purple-900" />
        </button>
        
        {/* Discount badge */}
        <div className="absolute top-3 left-3 bg-purple-700 text-white text-xs font-medium px-2 py-1 rounded-md">
          {discountPercentage}% OFF
        </div>
      </div>
      
      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`aspect-square rounded-md border overflow-hidden ${
              currentImage === index ? "ring-2 ring-purple-500" : ""
            }`}
          >
            <img src={image} alt={`${productName} thumbnail ${index + 1}`} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
