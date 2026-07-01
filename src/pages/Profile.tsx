import { ShoppingBag, HelpCircle, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

export default function Profile() {
  const { currentUser, userData, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !currentUser) {
      navigate('/auth');
    }
  }, [currentUser, loading, navigate]);

  if (loading || !currentUser) {
    return <div className="flex justify-center items-center h-64">
      <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
    </div>;
  }

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <div className="pb-20">
      <div className="relative w-full max-w-4xl mx-auto">
        {/* Cover Photo */}
        <div className="w-full aspect-[15/10] sm:aspect-[21/9] bg-gradient-to-r from-purple-900 to-indigo-900 rounded-b-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Profile Info Container */}
        <div className="relative px-4 flex flex-col items-center">
          {/* Profile Photo - Negative margin to overlap the cover */}
          <div className="-mt-24 w-48 h-48 rounded-full border-[6px] border-[#1a1a1a] bg-gray-800 shadow-2xl overflow-hidden flex items-center justify-center relative z-10">
             <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent" />
             <span className="text-6xl text-gray-400 font-bold uppercase relative z-10">
               {userData?.username?.charAt(0) || currentUser.email?.charAt(0) || '?'}
             </span>
          </div>

          {/* Username */}
          <h1 className="mt-4 text-3xl font-bold text-white tracking-tight">
            {userData?.username || 'მომხმარებელი'}
          </h1>
          <p className="text-gray-400 mt-1">{currentUser.email}</p>

          {/* Action List */}
          <div className="w-full max-w-md mt-10 space-y-3">
            <Link 
              to="/history"
              className="w-full flex items-center gap-4 bg-gray-800 hover:bg-gray-750 border border-gray-700 hover:border-gray-600 rounded-2xl p-4 transition-all group"
            >
              <div className="bg-purple-500/10 p-3 rounded-xl group-hover:bg-purple-500/20 transition-colors">
                <ShoppingBag className="w-6 h-6 text-purple-500" />
              </div>
              <span className="text-lg font-medium text-gray-100">შეძენილი პროდუქტები</span>
            </Link>

            <a 
              href="https://t.me/mlbbalmasebi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-4 bg-gray-800 hover:bg-gray-750 border border-gray-700 hover:border-gray-600 rounded-2xl p-4 transition-all group"
            >
              <div className="bg-blue-500/10 p-3 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                <HelpCircle className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-lg font-medium text-gray-100">დახმარება</span>
            </a>

            <div className="pt-4">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white rounded-2xl p-4 transition-all font-bold shadow-lg shadow-red-600/20"
              >
                <LogOut className="w-5 h-5" />
                გასვლა
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
