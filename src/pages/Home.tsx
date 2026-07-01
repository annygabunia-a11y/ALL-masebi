import React, { useState } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import PurchaseModal from '../components/PurchaseModal';
import { products, Product } from '../data';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="flex flex-col w-full">
      <Hero />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 sm:px-12 pb-12 flex-1 items-center w-full max-w-[1400px] mx-auto">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onPurchase={setSelectedProduct} 
          />
        ))}
      </div>
      
      <PurchaseModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
}
