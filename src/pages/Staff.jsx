import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { User, LogOut, FileText, Clock } from 'lucide-react';

const Staff = () => {
  const { userProfile, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-slate-50 font-['Plus_Jakarta_Sans']">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">S</div>
          <div>
            <h1 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Staff Portal</h1>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Amrit Hostel</p>
          </div>
        </div>
        <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
          <LogOut size={20} />
        </button>
      </nav>

      <main className="p-6 max-w-4xl mx-auto">
        {/* Welcome Card */}
        <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600">
              <User size={32} />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 italic">Namaste, {userProfile?.full_name || 'Staff Member'}!</h2>
              <p className="text-xs text-slate-500 font-medium">Department: {userProfile?.department || 'General'}</p>
            </div>
          </div>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-indigo-50 p-6 rounded-[24px] border border-indigo-100 hover:shadow-md transition-all cursor-pointer">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white mb-4">
              <FileText size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Apply Leave</h3>
            <p className="text-[10px] text-indigo-600 font-bold uppercase mt-1">Request Pass</p>
          </div>

          <div className="bg-emerald-50 p-6 rounded-[24px] border border-emerald-100 hover:shadow-md transition-all cursor-pointer">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white mb-4">
              <Clock size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">History</h3>
            <p className="text-[10px] text-emerald-600 font-bold uppercase mt-1">View Previous</p>
          </div>
        </div>

        {/* Info Note */}
        <div className="mt-8 p-4 bg-slate-800 rounded-2xl text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[2px]">Logged in as Staff • ID: {userProfile?.id?.slice(0, 8)}</p>
        </div>
      </main>
    </div>
  );
};

export default Staff;