import React from "react";
import { Search, User, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Header = () => {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white font-semibold text-xl">
            G
          </div>
          <span className="text-xl font-bold text-purple-900">Glory's Intimate Apparel</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search products..." className="pl-9 w-[200px] lg:w-[300px]" />
          </div>
          <Button variant="outline" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden md:inline">Account</span>
          </Button>
          <Button className="gap-2 bg-purple-700 hover:bg-purple-800">
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden md:inline">Cart (0)</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
