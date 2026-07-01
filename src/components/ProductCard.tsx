import React from 'react';
import { Diamond, Tag } from 'lucide-react';
import { Product } from '../data';

interface ProductCardProps {
  product: Product;
  onPurchase: (product: Product) => void;
}

export default function ProductCard({ product, onPurchase }: ProductCardProps) {
  return (
    <div className={`group p-6 rounded-2xl flex flex-col items-center text-center transition-all hover:scale-105 relative overflow-hidden ${
      product.isPremium 
        ? 'bg-yellow-500/5 border border-yellow-500/30 hover:bg-yellow-500/10 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)]' 
        : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]'
    }`}>
      {product.isPremium ? (
        <div className="absolute top-3 right-3 bg-yellow-500 text-black font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-tighter z-10">
          HOT
        </div>
      ) : (
        <div className={`absolute -top-10 -right-10 w-24 h-24 ${product.iconColor.replace('text-', 'bg-')}/10 rounded-full blur-3xl`}></div>
      )}
      
      <Diamond fill="currentColor" className={`w-20 h-20 mb-4 drop-shadow-[0_0_15px_rgba(147,51,234,0.3)] relative ${product.iconColor}`} />
      
      <h3 className={`text-xl font-bold mb-3 ${product.isPremium ? 'text-yellow-500' : 'text-white'}`}>{product.amount} ალმასი</h3>
      
      <div className={`${product.isPremium ? 'bg-yellow-500/20 border-yellow-500/30' : 'bg-white/10 border-white/5'} px-4 py-1.5 rounded-lg border mb-6`}>
        <span className="text-2xl font-black text-white">{product.price}₾</span>
      </div>
      
      <button
        onClick={() => onPurchase(product)}
        className={`w-full py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition-colors shadow-lg ${
          product.isPremium 
            ? 'bg-yellow-500 text-black hover:bg-yellow-600 shadow-yellow-500/20' 
            : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-600/20'
        }`}
      >
        ყიდვა
      </button>
    </div>
  );
}
