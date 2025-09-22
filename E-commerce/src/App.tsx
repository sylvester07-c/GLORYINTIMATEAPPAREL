import Header from "./components/Header";
import Breadcrumbs from "./components/Breadcrumbs";
import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductTabs from "./components/ProductTabs";
import RelatedProducts from "./components/RelatedProducts";
import Footer from "./components/Footer";

// Sample product data
const product = {
  id: "P-1001",
  name: "Satin Nightgown Set",
  price: 24500,
  originalPrice: 29900,
  rating: 4.8,
  reviews: 78,
  description: "Indulge in luxury with our premium satin nightgown set. This elegant ensemble features delicate lace trimming and a comfortable fit for a restful night's sleep.",
  features: [
    "Made from premium silky satin material",
    "Delicate lace trim detailing",
    "Adjustable shoulder straps",
    "Available in multiple colors",
    "Hand wash recommended"
  ],
  colors: ["Rose Pink", "Lavender", "Black", "Pearl White"],
  sizes: ["S", "M", "L", "XL"],
  images: [
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg"
  ]
};

// Related products
const relatedProducts = [
  {
    id: "P-1002",
    name: "Lace Trimmed Bralette",
    price: 15800,
    originalPrice: 18500,
    rating: 4.5,
    image: "/placeholder.svg"
  },
  {
    id: "P-1003",
    name: "Cotton Sleep Shorts",
    price: 12000,
    originalPrice: 14000,
    rating: 4.3,
    image: "/placeholder.svg"
  },
  {
    id: "P-1004",
    name: "Silk Pajama Set",
    price: 35000,
    originalPrice: 42000,
    rating: 4.9,
    image: "/placeholder.svg"
  },
  {
    id: "P-1005",
    name: "Seamless Underwear Pack",
    price: 18500,
    originalPrice: 22000,
    rating: 4.6,
    image: "/placeholder.svg"
  }
];

const App = () => {
  const handleAddToCart = (details: { product: string; color: string; size: string; quantity: number }) => {
    console.log("Added to cart:", details);
  };

  // Calculate discount percentage
  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-b from-pink-50 to-purple-50">
      <Header />

      {/* Main Content */}
      <main className="flex-1 py-8 px-4 md:px-6 md:py-10">
        <div className="container">
          <Breadcrumbs productName={product.name} />

          {/* Product Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <ProductGallery 
              images={product.images} 
              productName={product.name} 
              discountPercentage={discountPercentage} 
            />
            <ProductInfo product={product} onAddToCart={handleAddToCart} />
          </div>

          {/* Product Tabs */}
          <div className="mb-12">
            <ProductTabs />
          </div>

          {/* Related Products */}
          <RelatedProducts products={relatedProducts} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
