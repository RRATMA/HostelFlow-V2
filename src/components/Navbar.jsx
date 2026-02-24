

import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { userProfile, signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      window.location.replace('/login');
    } catch (error) {
      console.error("Logout error:", error);
      window.location.href = '/login';
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'warden': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'staff': return 'text-violet-600 bg-violet-50 border-violet-100';
      case 'student': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section with Circle Branding */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-3">
              {/* --- CIRCLE LOGO START --- */}
              <div className="w-12 h-12 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center shadow-md overflow-hidden p-1">
                <img 
                  src="/logo.png" 
                  alt="Amrit Campus Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=AC&background=4f46e5&color=fff'; }}
                />
              </div>
              {/* --- CIRCLE LOGO END --- */}

              <div className="flex flex-col">
                <h1 className="text-lg font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                  AMRIT <span className="text-indigo-600 italic">CAMPUS</span>
                </h1>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[2px]">Gate Pass System</p>
              </div>
            </div>
          </div>

          {/* User Info and Logout */}
          <div className="flex items-center space-x-6">
            {userProfile && (
              <>
                <div className="text-right hidden sm:flex flex-col items-end">
                  <p className="text-xs font-black text-slate-900 uppercase tracking-tight mb-1">
                    {userProfile.full_name || userProfile.name || 'User'}
                  </p>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getRoleBadgeColor(userProfile.role)}`}>
                    {userProfile.role}
                  </span>
                </div>
                
                <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>

                <button
                  onClick={handleLogout}
                  className="bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-sm border border-rose-100 flex items-center gap-2"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;