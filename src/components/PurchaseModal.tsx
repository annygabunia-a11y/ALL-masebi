import { X, Diamond } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Product } from '../data';

interface PurchaseModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PurchaseModal({ product, isOpen, onClose }: PurchaseModalProps) {
  const [accountId, setAccountId] = useState('');
  const [serverId, setServerId] = useState('');
  
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountId.trim() || !serverId.trim()) return;
    window.location.href = product.redirectUrl;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
        <div className="relative w-full max-w-md bg-[#141414] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 transform transition-all">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center mb-6 mt-2 relative">
            <div className={`absolute top-0 w-24 h-24 ${product.iconColor.replace('text-', 'bg-')}/10 rounded-full blur-3xl`}></div>
            <Diamond fill="currentColor" className={`w-12 h-12 mb-4 drop-shadow-[0_0_15px_rgba(147,51,234,0.3)] relative ${product.iconColor}`} />
            <h2 className={`text-2xl font-bold text-center ${product.isPremium ? 'text-yellow-500' : 'text-white'}`}>
              {product.amount} ალმასი
            </h2>
            <p className="text-gray-400 mt-1">სულ: <span className="font-bold text-white">{product.price}₾</span></p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5 uppercase tracking-wide text-[10px]">
                აქაუნთის ID
              </label>
              <input
                type="text"
                required
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                placeholder="მაგ-123456789"
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder-gray-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5 uppercase tracking-wide text-[10px]">
                აქაუნთის Server ID
              </label>
              <input
                type="text"
                required
                value={serverId}
                onChange={(e) => setServerId(e.target.value)}
                placeholder="მაგ-6264"
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder-gray-500"
              />
            </div>
            
            <button
              type="submit"
              className={`w-full mt-6 py-3.5 rounded-xl font-bold uppercase tracking-widest text-sm transition-colors shadow-lg ${
                product.isPremium 
                  ? 'bg-yellow-500 text-black hover:bg-yellow-600 shadow-yellow-500/20' 
                  : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-600/20'
              }`}
            >
              ყიდვა
            </button>
          </form>
        </div>
    </div>
  );
}
