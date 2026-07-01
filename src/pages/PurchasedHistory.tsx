import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PurchasedHistory() {
  return (
    <div className="pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to="/profile" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-5 h-5" />
          <span>უკან დაბრუნება</span>
        </Link>
        
        <h1 className="text-3xl font-bold text-white mb-8">შეძენილი პროდუქტები</h1>
        
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <span className="text-3xl">📦</span>
          </div>
          <p className="text-gray-400 text-lg">
            თქვენ ჯერ არაფერი შეგიძენიათ.
          </p>
          <Link to="/" className="mt-6 text-purple-400 hover:text-purple-300 font-medium">
            მთავარ გვერდზე გადასვლა
          </Link>
        </div>
      </div>
    </div>
  );
}
