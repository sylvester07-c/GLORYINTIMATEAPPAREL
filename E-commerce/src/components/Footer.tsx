import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="border-t bg-white py-8">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white font-semibold text-xl">
                G
              </div>
              <span className="text-xl font-bold text-purple-900">Glory's</span>
            </div>
            <p className="text-muted-foreground">
              Nigeria's premier destination for elegant and comfortable intimate apparel and nightwear.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">New Arrivals</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">Bestsellers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">Nightwear</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">Lingerie</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">FAQs</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">Shipping</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-purple-800">Returns</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium mb-4">Connect With Us</h3>
            <p className="text-muted-foreground mb-4">Subscribe to receive updates and exclusive offers</p>
            <div className="flex gap-2">
              <Input placeholder="Your email" className="bg-white" />
              <Button className="bg-purple-700 hover:bg-purple-800">Subscribe</Button>
            </div>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-center text-sm text-muted-foreground md:text-left mb-4 md:mb-0">
            © 2025 Glory's Intimate Apparel. All rights reserved.
          </p>
          <p className="text-center text-sm text-muted-foreground md:text-right">
            Made with elegance in Lagos, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
