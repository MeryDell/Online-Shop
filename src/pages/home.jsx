import { useState } from "react";
import { useOutletContext } from "react-router";

import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import ProductModal from "../components/ProductModal"; 

function Home() {
  const { addToCart } = useOutletContext();
  
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <main>
        <Hero />
        <ProductList 
          onAddToCart={addToCart} 
          onProductClick={setSelectedProduct} 
        />
      </main>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={addToCart} 
        />
      )}
    </div>
  );
}

export default Home;