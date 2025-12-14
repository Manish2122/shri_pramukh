import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Images
import nutImg from "@assets/generated_images/steel_hexagonal_nut_product_shot.png";
import boltImg from "@assets/generated_images/stainless_steel_bolt_product_shot.png";
import screwImg from "@assets/generated_images/metal_screws_product_shot.png";

const products = [
  { id: 1, name: "Hex Nut M12", category: "Nuts", image: nutImg, spec: "Stainless Steel 304" },
  { id: 2, name: "Flange Bolt", category: "Bolts", image: boltImg, spec: "High Tensile 8.8" },
  { id: 3, name: "Drywall Screw", category: "Screws", image: screwImg, spec: "Black Phosphate" },
  { id: 4, name: "Nylock Nut", category: "Nuts", image: nutImg, spec: "Zinc Plated" },
  { id: 5, name: "Carriage Bolt", category: "Bolts", image: boltImg, spec: "Galvanized" },
  { id: 6, name: "Self-Drilling Screw", category: "Screws", image: screwImg, spec: "Stainless Steel 316" },
  { id: 7, name: "Dome Nut", category: "Nuts", image: nutImg, spec: "Brass Finish" },
  { id: 8, name: "Allen Bolt", category: "Bolts", image: boltImg, spec: "Alloy Steel" },
];

const categories = ["All", "Nuts", "Bolts", "Screws"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      {/* Page Header */}
      <div className="bg-primary pt-32 pb-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-wider mb-4">Our Products</h1>
          <p className="text-gray-400 max-w-xl mx-auto">Engineered for durability and performance. Browse our catalogue of high-grade industrial fasteners.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-sm font-bold uppercase tracking-wider text-sm transition-all duration-300 border ${
                activeCategory === cat 
                  ? "bg-accent border-accent text-white" 
                  : "bg-transparent border-gray-200 text-gray-500 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={product.id}
                className="bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="aspect-square bg-gray-50 p-8 flex items-center justify-center overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs text-accent font-bold uppercase tracking-wider block mb-1">{product.category}</span>
                  <h3 className="text-lg font-display font-bold text-primary mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{product.spec}</p>
                  <Button className="w-full bg-primary text-white hover:bg-primary/90 rounded-sm uppercase font-bold text-xs tracking-wider">
                    Enquire Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
