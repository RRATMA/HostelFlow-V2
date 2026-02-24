import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';

const UpdatePassword = () => {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // Redirect if no session is detected (optional but safer)
  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        // user link click karun ala nasel tar he alert dakhvel
        console.log("No active reset session found.");
      }
    };
    getSession();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.updateUser({ password: password });

    if (error) {
      alert("Error: " + error.message);
    } else {
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4">
        <div className="max-w-md w-full bg-white rounded-[30px] p-10 shadow-xl text-center border border-emerald-100">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Updated!</h2>
          <p className="text-slate-500 font-bold mt-2 text-sm uppercase tracking-wide">Your password has been reset successfully.</p>
          <p className="text-slate-400 mt-4 text-[10px] font-black uppercase tracking-widest">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-[30px] p-10 shadow-xl border border-slate-100">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-tight">
            Set New <span className="text-indigo-600">Password</span>
          </h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[2px] mt-2">Create a strong secure password</p>
        </div>
        
        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] ml-1">New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="password" placeholder="Min. 6 characters" required minLength={6}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-indigo-500 transition font-bold text-slate-700"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full py-5 bg-[#0F172A] text-white rounded-2xl font-black uppercase tracking-[2px] shadow-xl hover:bg-indigo-600 transition flex justify-center items-center gap-2 text-[12px]"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;