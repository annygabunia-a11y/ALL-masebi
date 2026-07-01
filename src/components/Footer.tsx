import React from 'react';
import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-4 px-8 bg-[#141414] border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="text-[10px] uppercase tracking-[0.2em] opacity-30 font-medium text-white text-center sm:text-left">
        © 2024 MLBB GEORGIA DIAMOND MARKETPLACE
      </div>
      <div className="flex gap-4">
        <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity">
          <Facebook className="w-4 h-4 text-white" />
        </a>
        <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity">
          <Instagram className="w-4 h-4 text-white" />
        </a>
      </div>
    </footer>
  );
}
