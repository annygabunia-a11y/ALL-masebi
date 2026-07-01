import { AlertTriangle } from 'lucide-react';

export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-6 text-center">
      <h1 className="text-5xl font-black mb-4 tracking-tighter uppercase text-white">
        MOBILE LEGENDS <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">ალმასები</span>
      </h1>
      
      <div className="max-w-2xl bg-red-500/10 border border-red-500/30 rounded-xl px-6 py-3 flex items-center gap-4">
        <div className="p-2 bg-red-500 rounded-lg flex-shrink-0">
          <AlertTriangle className="w-5 h-5 text-white" />
        </div>
        <p className="text-sm font-semibold text-red-200 text-left leading-tight">
          ალმასები ირიცხება მხოლოდ Global რეგიონზე. <br/>
          <span className="opacity-70">ფილიპინურ აქაუნთებზე არ ჩაირიცხება</span>
        </p>
      </div>
    </div>
  );
}
