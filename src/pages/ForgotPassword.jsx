import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle, Send } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) {
      alert(error.message);
    } else {
      setSubmitted(true);
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4 font-sans">
        <div className="max-w-md w-full bg-white rounded-[30px] p-10 shadow-xl text-center border border-slate-100">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Check Email</h2>
          <p className="text-slate-500 mt-4 font-medium text-sm">
            We've sent a password reset link to <br/>
            <span className="text-indigo-600 font-bold">{email}</span>
          </p>
          <div className="mt-8 pt-6 border-t border-slate-50">
            <Link to="/login" className="text-slate-400 hover:text-indigo-600 font-black text-[10px] uppercase tracking-widest transition">
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-[30px] p-10 shadow-xl border border-slate-100">
        <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-600 mb-8 transition font-bold text-[10px] uppercase tracking-widest">
          <ArrowLeft size={14} /> Back
        </Link>
        
        <div className="mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Forgot <span className="text-indigo-600">Password?</span></h2>
          <p className="text-slate-400 mt-2 text-xs font-bold uppercase tracking-wider leading-relaxed">Enter your registered email to receive a recovery link.</p>
        </div>
        
        <form onSubmit={handleReset} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="email" placeholder="e.g. name@college.com" required
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition font-bold text-slate-700"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full py-5 bg-[#0F172A] text-white rounded-2xl font-black uppercase tracking-[2px] shadow-xl hover:bg-indigo-600 transition flex justify-center items-center gap-3 text-[12px]"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <><Send size={16}/> Send Reset Link</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;