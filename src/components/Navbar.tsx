import { Diamond, UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-[#141414] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-purple-600 flex items-center justify-center rounded-lg shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              <Diamond className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight uppercase text-white">
              ალმასები <span className="text-purple-400">იაფად</span>
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-medium uppercase opacity-70 tracking-widest text-white">ონლაინ</span>
            </div>
            <button
              onClick={() => navigate(currentUser ? '/profile' : '/auth')}
              className="w-10 h-10 rounded-full border-2 border-purple-500 overflow-hidden cursor-pointer bg-gray-700 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#141414] transition-all hover:scale-105"
            >
              <UserCircle className="w-6 h-6 text-white/60" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
