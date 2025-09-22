import React, { useState } from "react";
import { Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NairaAmount } from "@/components/NairaAmount";

interface ProductInfoProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice: number;
    rating: number;
    reviews: number;
    description: string;
    features: string[];
    colors: string[];
    sizes: string[];
  };
  onAddToCart: (details: { product: string; color: string; size: string; quantity: number }) => void;
}

const ProductInfo = ({ product, onAddToCart }: ProductInfoProps) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1]); // Default to M
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  const handleAddToCart = () => {
    onAddToCart({
      product: product.name,
      color: selectedColor,
      size: selectedSize,
      quantity
    });
  };

  const handleToggleWishlist = () => {
    setWishlist(!wishlist);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-purple-900 mb-2">{product.name}</h1>
        <div className="flex items-center space-x-2">
          {/* Star Rating */}
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) 
                    ? "fill-yellow-400 text-yellow-400" 
                    : i < product.rating 
                      ? "fill-yellow-400 text-yellow-400 opacity-50" 
                      : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
        </div>
      </div>

      {/* Pricing */}
      <div className="flex items-baseline space-x-3">
        <span className="text-2xl font-bold text-purple-900">
          <NairaAmount amount={product.price} size="2xl" />
        </span>
        <span className="text-lg text-muted-foreground line-through">
          <NairaAmount amount={product.originalPrice} />
        </span>
      </div>

      {/* Product Description */}
      <p className="text-muted-foreground">{product.description}</p>

      {/* Color Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Color: {selectedColor}</label>
        <div className="flex items-center space-x-2">
          {product.colors.map((color) => {
            const colorMap: Record<string, string> = {
              "Rose Pink": "bg-pink-400",
              "Lavender": "bg-purple-300",
              "Black": "bg-black",
              "Pearl White": "bg-white"
            };
            
            return (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full ${colorMap[color] || "bg-gray-300"} ${
                  selectedColor === color 
                    ? "ring-2 ring-offset-2 ring-purple-700" 
                    : "border border-gray-200"
                }`}
                aria-label={color}
              />
            );
          })}
        </div>
      </div>

      {/* Size Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Size</label>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`h-10 w-12 rounded-md flex items-center justify-center ${
                selectedSize === size
                  ? "bg-purple-700 text-white"
                  : "border border-gray-200 bg-white hover:border-purple-200 hover:bg-purple-50"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Quantity</label>
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            size="icon" 
            disabled={quantity <= 1}
            onClick={() => setQuantity(q => Math.max(1, q - 1))}
          >
            -
          </Button>
          <span className="w-10 text-center">{quantity}</span>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setQuantity(q => q + 1)}
          >
            +
          </Button>
        </div>
      </div>

      {/* Call to Action */}
      <div className="flex items-center space-x-4">
        <Button 
          className="flex-1 bg-purple-700 hover:bg-purple-800 text-white"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          className="h-10 w-10"
          onClick={handleToggleWishlist}
        >
          <Heart className={`h-5 w-5 ${wishlist ? "fill-red-500 text-red-500" : ""}`} />
        </Button>
      </div>

      {/* Features */}
      <div className="pt-4 border-t">
        <h3 className="text-lg font-medium mb-2">Features</h3>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          {product.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductInfo;
