import React from "react";
import { Star, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NairaAmount } from "@/components/NairaAmount";

interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  image: string;
}

interface RelatedProductsProps {
  products: RelatedProduct[];
}

const RelatedProducts = ({ products }: RelatedProductsProps) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-purple-900 mb-6">You May Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-square relative overflow-hidden rounded-t-lg">
              <img 
                src={product.image} 
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
              {/* Discount badge */}
              {product.originalPrice > product.price && (
                <div className="absolute top-2 right-2 bg-purple-700 text-white text-xs font-medium px-2 py-0.5 rounded">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </div>
              )}
              <Button 
                variant="outline" 
                size="icon" 
                className="absolute top-2 left-2 h-8 w-8 rounded-full bg-white/70 hover:bg-white"
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            <CardContent className="p-4">
              <h3 className="font-medium mb-1 line-clamp-2">{product.name}</h3>
              <div className="flex items-center mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${
                        i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs ml-1">{product.rating}</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="font-bold text-purple-900">
                  <NairaAmount amount={product.price} />
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-muted-foreground line-through">
                    <NairaAmount amount={product.originalPrice} size="sm" />
                  </span>
                )}
              </div>
              <Button className="w-full mt-3 bg-purple-700 hover:bg-purple-800">
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
