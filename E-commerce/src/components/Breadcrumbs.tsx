import React from "react";
import { ChevronRight } from "lucide-react";

interface BreadcrumbsProps {
  productName: string;
}

const Breadcrumbs = ({ productName }: BreadcrumbsProps) => {
  return (
    <nav className="flex items-center text-sm text-muted-foreground mb-6">
      <a href="#" className="hover:text-purple-800">Home</a>
      <ChevronRight className="mx-2 h-4 w-4" />
      <a href="#" className="hover:text-purple-800">Nightwear</a>
      <ChevronRight className="mx-2 h-4 w-4" />
      <span className="text-purple-900 font-medium">{productName}</span>
    </nav>
  );
};

export default Breadcrumbs;
