
// ///UUUUUUUUUUUUUIIIIIIIIIIIIIII
// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';
// import { Mail, Lock, ChevronRight, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const { signIn } = useAuth(); // useAuth hook vaprun
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (document.getElementById('premium-login-styles')) return;
//     const s = document.createElement("style");
//     s.id = 'premium-login-styles';
//     s.innerHTML = `
//       @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      
//       .auth-wrapper {
//         font-family: 'Plus Jakarta Sans', sans-serif;
//         background: #0f172a;
//         background-image: 
//           radial-gradient(circle at 0% 0%, rgba(79, 70, 229, 0.15) 0%, transparent 40%),
//           radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.1) 0%, transparent 40%);
//         min-height: 100vh;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//       }

//       .glass-card {
//         background: rgba(255, 255, 255, 0.03);
//         backdrop-filter: blur(12px);
//         border: 1px solid rgba(255, 255, 255, 0.08);
//         border-radius: 24px;
//         width: 100%;
//         max-width: 420px;
//         padding: 40px;
//         box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
//       }

//       .input-group {
//         position: relative;
//         margin-bottom: 20px;
//       }

//       .input-field {
//         width: 100%;
//         background: rgba(255, 255, 255, 0.05) !important;
//         border: 2px solid rgba(255, 255, 255, 0.1);
//         border-radius: 12px;
//         padding: 14px 14px 14px 48px;
//         color: white !important;
//         font-size: 15px;
//         transition: 0.3s;
//       }

//       .input-field:focus {
//         border-color: #6366f1;
//         background: rgba(255, 255, 255, 0.08) !important;
//         outline: none;
//         box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
//       }

//       .login-btn {
//         width: 100%;
//         background: #6366f1;
//         color: white;
//         padding: 14px;
//         border-radius: 12px;
//         font-weight: 700;
//         border: none;
//         cursor: pointer;
//         transition: 0.3s;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 10px;
//         text-transform: uppercase;
//         letter-spacing: 1px;
//         font-size: 13px;
//       }

//       .login-btn:hover {
//         background: #4f46e5;
//         transform: translateY(-2px);
//         box-shadow: 0 10px 20px -5px rgba(79, 70, 229, 0.4);
//       }

//       .login-btn:disabled {
//         opacity: 0.6;
//         cursor: not-allowed;
//         transform: none;
//       }

//       .logo-container {
//         width: 90px;
//         height: 90px;
//         margin: 0 auto 20px;
//         background: white;
//         padding: 4px;
//         border-radius: 20px;
//         box-shadow: 0 10px 20px rgba(0,0,0,0.2);
//         border: 2px solid rgba(99, 102, 241, 0.2);
//       }

//       .logo-img {
//         width: 100%;
//         height: 100%;
//         object-fit: contain;
//         border-radius: 16px;
//       }
//     `;
//     document.head.appendChild(s);
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       // signIn function hook madhun call karne
//       const { data, error: signInError } = await signIn(email.trim(), password);
      
//       if (signInError) {
//         // Error handling
//         if (signInError.message.includes('Email not confirmed')) {
//           setError('Email verification pending. Please check your inbox.');
//         } else if (signInError.message.includes('Invalid login credentials')) {
//           setError('Incorrect email or password.');
//         } else {
//           setError(signInError.message);
//         }
//       } else if (data?.user) {
//         // Jar login success jhala, tar thodya velat redirect karne (Session sync sathi)
//         setTimeout(() => {
//           navigate('/');
//         }, 500);
//       }
//     } catch (err) {
//       setError('Connection failed. Please check your internet.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-wrapper px-4">
//       <div className="glass-card">
//         {/* Logo Section */}
//         <div className="text-center mb-8">
//           <div className="logo-container">
//             {/* Logo path check kara - public folder madhye asava */}
//             <img src="/logo.png" alt="Logo" className="logo-img" onError={(e) => e.target.src="https://api.dicebear.com/7.x/initials/svg?seed=AH"} />
//           </div>
//           <h1 className="text-2xl font-black text-white tracking-tighter italic">AMRIT <span className="text-indigo-400">HOSTEL</span></h1>
//           <p className="text-slate-500 text-[9px] font-bold tracking-[4px] uppercase mt-2 opacity-80">Smart Gatepass System</p>
//         </div>

//         {/* Form Section */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {error && (
//             <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-bold flex items-start gap-3">
//               <AlertCircle size={16} className="shrink-0" />
//               <span>{error}</span>
//             </div>
//           )}

//           <div className="input-group">
//             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
//             <input 
//               type="email" 
//               className="input-field" 
//               placeholder="Official Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required 
//             />
//           </div>

//           <div className="input-group">
//             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
//             <input 
//               type="password" 
//               className="input-field" 
//               placeholder="Secure Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required 
//             />
//           </div>

//           <button type="submit" className="login-btn mt-2" disabled={loading}>
//             {loading ? <Loader2 className="animate-spin" size={20} /> : (
//               <>Access Portal <ChevronRight size={18} /></>
//             )}
//           </button>
//         </form>

//         <div className="mt-8 text-center border-t border-white/5 pt-6">
//           <Link to="/forgot-password" size={16} className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-indigo-400 transition-all">
//             Forgot Password?
//           </Link>
//         </div>

//         <div className="mt-8 flex items-center justify-center gap-2 opacity-20">
//           <ShieldCheck className="text-white" size={12} />
//           <span className="text-[8px] text-white font-bold tracking-[3px] uppercase italic">Military Grade Encryption</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;




import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabaseClient'; // Role check sathi
import { Mail, Lock, ChevronRight, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (document.getElementById('premium-login-styles')) return;
    const s = document.createElement("style");
    s.id = 'premium-login-styles';
    s.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      
      .auth-wrapper {
        font-family: 'Plus Jakarta Sans', sans-serif;
        background: #0f172a;
        background-image: 
          radial-gradient(circle at 0% 0%, rgba(79, 70, 229, 0.15) 0%, transparent 40%),
          radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.1) 0%, transparent 40%);
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .glass-card {
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 24px;
        width: 100%;
        max-width: 420px;
        padding: 40px;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      }

      .input-group {
        position: relative;
        margin-bottom: 20px;
      }

      .input-field {
        width: 100%;
        background: rgba(255, 255, 255, 0.05) !important;
        border: 2px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 14px 14px 14px 48px;
        color: white !important;
        font-size: 15px;
        transition: 0.3s;
      }

      .input-field:focus {
        border-color: #6366f1;
        background: rgba(255, 255, 255, 0.08) !important;
        outline: none;
        box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
      }

      .login-btn {
        width: 100%;
        background: #6366f1;
        color: white;
        padding: 14px;
        border-radius: 12px;
        font-weight: 700;
        border: none;
        cursor: pointer;
        transition: 0.3s;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-size: 13px;
      }

      .login-btn:hover {
        background: #4f46e5;
        transform: translateY(-2px);
        box-shadow: 0 10px 20px -5px rgba(79, 70, 229, 0.4);
      }

      .login-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }

      .logo-container {
        width: 90px;
        height: 90px;
        margin: 0 auto 20px;
        background: white;
        padding: 4px;
        border-radius: 20px;
        box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        border: 2px solid rgba(99, 102, 241, 0.2);
      }

      .logo-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 16px;
      }
    `;
    document.head.appendChild(s);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error: signInError } = await signIn(email.trim(), password);
      
      if (signInError) {
        if (signInError.message.includes('Email not confirmed')) {
          setError('Email verification pending. Please check your inbox.');
        } else if (signInError.message.includes('Invalid login credentials')) {
          setError('Incorrect email or password.');
        } else {
          setError(signInError.message);
        }
        setLoading(false);
        return;
      }

      if (data?.user) {
        // --- ROLE BASED REDIRECTION LOGIC ---
        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('role')
          .eq('id', data.user.id)
          .single();

        if (profileError) throw profileError;

        // Role pramane redirect karne
        setTimeout(() => {
          if (profile.role === 'admin') navigate('/admin');
          else if (profile.role === 'warden') navigate('/warden');
          else if (profile.role === 'guard') navigate('/guard');
          else navigate('/student'); // Default student
        }, 600);
      }
    } catch (err) {
      console.error(err);
      setError('System sync failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper px-4">
      <div className="glass-card">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="logo-container">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="logo-img" 
              onError={(e) => e.target.src="https://api.dicebear.com/7.x/initials/svg?seed=AH"} 
            />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tighter italic">
            AMRIT <span className="text-indigo-400">HOSTEL</span>
          </h1>
          <p className="text-slate-500 text-[9px] font-bold tracking-[4px] uppercase mt-2 opacity-80">
            Smart Gatepass System
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-bold flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="input-group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="email" 
              className="input-field" 
              placeholder="Official Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="password" 
              className="input-field" 
              placeholder="Secure Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="login-btn mt-2" disabled={loading}>
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>Access Portal <ChevronRight size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/5 pt-6">
          <Link to="/forgot-password" size={16} className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-indigo-400 transition-all">
            Forgot Password?
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 opacity-20">
          <ShieldCheck className="text-white" size={12} />
          <span className="text-[8px] text-white font-bold tracking-[3px] uppercase italic">
            AMRIT
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;