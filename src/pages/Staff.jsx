import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  User, LogOut, FileText, Clock, Send, 
  ChevronRight, Calendar, Briefcase, Zap, X, Loader2 
} from 'lucide-react';

const Staff = () => {
  const { userProfile, signOut } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (window.confirm("Logout karayche?")) {
      await signOut();
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-10 text-left">
      
      {/* Dark Header Section */}
      <header className="relative bg-[#1E293B] text-white pt-10 pb-20 px-4 text-center">
        <button 
          onClick={handleLogout} 
          className="absolute top-4 right-4 flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all"
        >
          Logout <LogOut size={14} />
        </button>

        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-2xl border-2 border-white/20 p-1 overflow-hidden bg-white/10 shadow-2xl">
            <div className="w-full h-full bg-slate-700 rounded-xl flex items-center justify-center">
              <User size={32} className="text-slate-400" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-serif italic mb-2 tracking-tight">Staff Console</h1>
        <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-8">
          {userProfile?.full_name || 'Staff Member'} • {userProfile?.department || 'Department'}
        </p>

        {/* Quick Stats / Info Row */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white/10 rounded-xl p-3 border border-white/10">
            <p className="text-[9px] font-black text-slate-400 uppercase">Status</p>
            <p className="text-sm font-black text-emerald-400">ON DUTY</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 border border-white/10">
            <p className="text-[9px] font-black text-slate-400 uppercase">Staff ID</p>
            <p className="text-sm font-black text-white">#{userProfile?.id?.slice(0, 5).toUpperCase()}</p>
          </div>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-indigo-600 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase shadow-lg hover:bg-indigo-700 text-white transition-all active:scale-95"
          >
            <FileText size={18} className="mb-1" /> Apply Leave
          </button>
          <div className="bg-white/10 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase border border-white/20">
            <Clock size={18} className="mb-1 text-amber-400" /> History
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto p-4 md:p-8 -mt-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-black uppercase italic text-slate-800 flex items-center gap-2">
              <Briefcase size={20} className="text-indigo-500" /> Recent Activities
            </h3>
          </div>

          <div className="divide-y divide-slate-50">
            {/* Sample Entry - Replace with actual data mapping */}
            <div className="p-6 md:px-8 flex items-center justify-between hover:bg-slate-50/50 transition-all">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Calendar size={24} />
                </div>
                <div className="text-left">
                  <p className="font-black text-sm uppercase tracking-tight text-slate-800">Sick Leave Request</p>
                  <p className="text-[11px] font-bold text-slate-400 uppercase mt-1">Applied on 24 Feb • 2 Days</p>
                </div>
              </div>
              <span className="text-[9px] font-black uppercase px-4 py-2 rounded-full border-2 border-orange-100 text-orange-600 bg-orange-50/50">
                Pending
              </span>
            </div>

            {/* Empty State placeholder if no data */}
            <div className="py-20 text-center opacity-40">
              <Zap size={40} className="mx-auto text-slate-200 mb-2" />
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">No recent logs found</p>
            </div>
          </div>
        </div>
      </main>

      {/* Leave Application Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowForm(false)}></div>
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] relative z-10 shadow-2xl overflow-hidden">
            <div className="bg-slate-900 p-8 text-white relative">
              <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"><X size={20}/></button>
              <h2 className="text-2xl font-black uppercase italic tracking-tighter">Apply for Leave</h2>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Staff Administration Portal</p>
            </div>
            
            <form className="p-8 grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase px-1">Reason for Leave</label>
                <input className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-sm font-bold outline-none focus:border-indigo-500 transition-all" placeholder="Emergency / Sick Leave / Personal" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase px-1">From Date</label>
                <input type="date" className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-sm font-bold outline-none focus:border-indigo-500" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase px-1">To Date</label>
                <input type="date" className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-sm font-bold outline-none focus:border-indigo-500" />
              </div>
              <button disabled={loading} className="col-span-2 mt-4 bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl flex justify-center items-center gap-2 hover:bg-indigo-700 transition-all">
                {loading ? <Loader2 className="animate-spin" size={18}/> : <><Send size={16}/> Submit Application</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Staff;