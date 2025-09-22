import React from "react";
import { Star } from "lucide-react";
import { Button } from "./components/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProductTabs = () => {
  return (
    <Tabs defaultValue="details">
      <TabsList className="w-full max-w-md mx-auto grid grid-cols-3">
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="care">Care Instructions</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>
      
      <TabsContent value="details" className="mt-6 bg-white p-6 rounded-lg shadow-sm">
        <div className="prose max-w-none">
          <h3 className="text-xl font-medium mb-3 text-purple-900">Product Details</h3>
          <p>Our Satin Nightgown Set is the epitome of elegant comfort. Designed with premium materials and careful attention to detail, this set offers both luxury and practicality for your evening routine.</p>
          <p>The flowing silhouette and adjustable straps ensure a perfect fit for all body types, while the premium satin material feels silky smooth against your skin for the most comfortable night's sleep.</p>
          <h4 className="text-lg font-medium mt-4 mb-2 text-purple-800">Materials</h4>
          <ul>
            <li>95% Polyester Satin</li>
            <li>5% Spandex</li>
            <li>Lace: 90% Nylon, 10% Elastane</li>
          </ul>
        </div>
      </TabsContent>
      
      <TabsContent value="care" className="mt-6 bg-white p-6 rounded-lg shadow-sm">
        <div className="prose max-w-none">
          <h3 className="text-xl font-medium mb-3 text-purple-900">Care Instructions</h3>
          <ul className="space-y-2">
            <li>Hand wash in cold water with mild detergent</li>
            <li>Do not bleach or use harsh chemicals</li>
            <li>Do not wring or twist</li>
            <li>Lay flat or hang to dry</li>
            <li>Cool iron if necessary</li>
            <li>Store in a cool, dry place away from direct sunlight</li>
          </ul>
        </div>
      </TabsContent>
      
      <TabsContent value="reviews" className="mt-6 bg-white p-6 rounded-lg shadow-sm">
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-medium text-purple-900">Customer Reviews</h3>
            <Button className="bg-purple-700 hover:bg-purple-800">Write a Review</Button>
          </div>
          <div className="space-y-6">
            <div className="border-b pb-4">
              <div className="flex justify-between mb-1">
                <div className="font-medium">Mirabel O.</div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="text-sm text-muted-foreground mb-2">March 15, 2025</div>
              <p>This nightgown is absolutely beautiful and exactly what I was looking for. The material is soft and luxurious. I ordered the lavender in size M and it fits perfectly.</p>
            </div>
            <div className="border-b pb-4">
              <div className="flex justify-between mb-1">
                <div className="font-medium">Chioma E.</div>
                <div className="flex items-center">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="w-4 h-4 text-gray-300" />
                </div>
              </div>
              <div className="text-sm text-muted-foreground mb-2">March 3, 2025</div>
              <p>Very comfortable and elegant. The color is beautiful, but slightly different than pictured. I love the lace details and the quality feels good for the price.</p>
            </div>
            <div className="text-center">
              <Button variant="outline" className="mt-4">Load More Reviews</Button>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default ProductTabs;
