// import React, { useState, useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';
// import { Mail, Lock, ChevronRight, Loader2 } from 'lucide-react';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const { signIn } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (document.getElementById('crystal-pro-styles')) return;
//     const s = document.createElement("style");
//     s.id = 'crystal-pro-styles';
//     s.innerHTML = `
//       @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      
//       .main-canvas {
//         font-family: 'Plus Jakarta Sans', sans-serif;
//         background-color: #f8fafc;
//         background-image: 
//           radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.08) 0, transparent 50%), 
//           radial-gradient(at 100% 100%, rgba(236, 72, 153, 0.08) 0, transparent 50%);
//         height: 100vh;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//       }

//       .crystal-card {
//         background: rgba(255, 255, 255, 0.7);
//         backdrop-filter: blur(20px) saturate(180%);
//         border: 1px solid rgba(255, 255, 255, 0.4);
//         border-radius: 30px;
//         box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.05);
//       }

//       .input-premium {
//         background: white !important;
//         border: 1px solid #e2e8f0 !important;
//         color: #1e293b !important;
//         border-radius: 12px;
//         transition: 0.3s;
//       }

//       .input-premium:focus {
//         border-color: #3b82f6 !important;
//         box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.08) !important;
//         outline: none;
//       }

//       .btn-luxury {
//         background: #1e293b;
//         color: white;
//         border: none;
//         border-radius: 12px;
//         font-weight: 600;
//         transition: 0.3s;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 8px;
//         cursor: pointer;
//       }

//       .logo-box {
//         width: 100px;
//         height: 100px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         margin-bottom: 20px;
//         position: relative;
//       }

//       .logo-img {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//         border-radius: 50%;
//         border: 2px solid #ffffff;
//         box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
//       }
//     `;
//     document.head.appendChild(s);
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);
//     const result = await signIn(email, password);
//     if (result.success) navigate('/');
//     else setError(result.error || 'Invalid credentials. Please try again.');
//     setLoading(false);
//   };

//   return (
//     <div className="main-canvas px-4">
//       <div className="w-full max-w-[380px]">
        
//         {/* Header Section */}
//         <div className="flex flex-col items-center text-center">
//           <div className="logo-box">
//              <img src="/logo.png" alt="Logo" className="logo-img" />
//           </div>
//           <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">AMRIT</h1>
//           <p className="text-blue-600 text-[10px] mt-1 font-bold tracking-[3px] uppercase">Hostel Gate Pass System</p>
//         </div>

//         {/* Crystal Form Card */}
//         <div className="crystal-card p-8 mt-8">
//           <form onSubmit={handleSubmit} className="space-y-5">
            
//             {error && (
//               <div className="text-red-500 text-[11px] bg-red-50 p-3 rounded-lg border border-red-100 font-semibold text-center">
//                 {error}
//               </div>
//             )}

//             <div className="space-y-2">
//               <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
//               <div className="relative">
//                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full pl-11 pr-4 py-3.5 input-premium text-sm"
//                   placeholder="name@college.edu"
//                   required
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
//               <div className="relative">
//                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pl-11 pr-4 py-3.5 input-premium text-sm"
//                   placeholder="••••••••"
//                   required
//                 />
//               </div>

//               {/* Forgot Password - Repositioned to center-bottom of field */}
//               <div className="flex justify-center pt-1">
//                 <Link 
//                   to="/forgot-password" 
//                   className="text-[10px] font-bold text-slate-400 hover:text-blue-600 transition uppercase tracking-wider"
//                 >
//                   Forgot your password?
//                 </Link>
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3.5 btn-luxury mt-2 disabled:opacity-50"
//             >
//               {loading ? (
//                 <Loader2 className="animate-spin" size={18} />
//               ) : (
//                 <>Sign In <ChevronRight size={16} /></>
//               )}
//             </button>
//           </form>
//         </div>

//         <footer className="mt-12 text-center">
//           <p className="text-slate-400 text-[9px] font-bold tracking-[2px] uppercase">
//             © 2026 AMRIT CAMPUS
//           </p>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default Login;



// ///////////////////
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';
// import { Mail, Lock, ChevronRight, Loader2 } from 'lucide-react';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const { signIn } = useAuth();

//   useEffect(() => {
//     if (document.getElementById('crystal-pro-styles')) return;
//     const s = document.createElement("style");
//     s.id = 'crystal-pro-styles';
//     s.innerHTML = `
//       @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      
//       .main-canvas {
//         font-family: 'Plus Jakarta Sans', sans-serif;
//         background-color: #f8fafc;
//         background-image: 
//           radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.08) 0, transparent 50%), 
//           radial-gradient(at 100% 100%, rgba(236, 72, 153, 0.08) 0, transparent 50%);
//         height: 100vh;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//       }

//       .crystal-card {
//         background: rgba(255, 255, 255, 0.7);
//         backdrop-filter: blur(20px) saturate(180%);
//         border: 1px solid rgba(255, 255, 255, 0.4);
//         border-radius: 30px;
//         box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.05);
//       }

//       .input-premium {
//         background: white !important;
//         border: 1px solid #e2e8f0 !important;
//         color: #1e293b !important;
//         border-radius: 12px;
//         transition: 0.3s;
//       }

//       .input-premium:focus {
//         border-color: #3b82f6 !important;
//         box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.08) !important;
//         outline: none;
//       }

//       .btn-luxury {
//         background: #1e293b;
//         color: white;
//         border: none;
//         border-radius: 12px;
//         font-weight: 600;
//         transition: 0.3s;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 8px;
//         cursor: pointer;
//       }

//       .logo-box {
//         width: 100px;
//         height: 100px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         margin-bottom: 20px;
//         position: relative;
//       }

//       .logo-img {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//         border-radius: 50%;
//         border: 2px solid #ffffff;
//         box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
//       }
//     `;
//     document.head.appendChild(s);
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const result = await signIn(email, password);
      
//       if (result.success) {
//         // ✅ CRITICAL FIX: Hard Redirect using window.location.href
//         // refresh karnyachi garaj padnar nahi, system automatic dashboard load karel.
//         window.location.href = "/"; 
//       } else {
//         // String format error extraction
//         const errorMsg = result.error?.message || result.error || 'Invalid credentials';
//         setError(String(errorMsg)); 
//         setLoading(false);
//       }
//     } catch (err) {
//       setError(err.message || 'An unexpected error occurred');
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="main-canvas px-4">
//       <div className="w-full max-w-[380px]">
        
//         {/* Header Section with maintained LOGO */}
//         <div className="flex flex-col items-center text-center">
//           <div className="logo-box">
//              <img src="/logo.png" alt="Logo" className="logo-img" />
//           </div>
//           <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">AMRIT</h1>
//           <p className="text-blue-600 text-[10px] mt-1 font-bold tracking-[3px] uppercase">Hostel Gate Pass System</p>
//         </div>

//         {/* Crystal Form Card */}
//         <div className="crystal-card p-8 mt-8">
//           <form onSubmit={handleSubmit} className="space-y-5">
            
//             {error && (
//               <div className="text-red-500 text-[11px] bg-red-50 p-3 rounded-lg border border-red-100 font-semibold text-center">
//                 {error}
//               </div>
//             )}

//             <div className="space-y-2">
//               <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
//               <div className="relative">
//                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full pl-11 pr-4 py-3.5 input-premium text-sm"
//                   placeholder="name@college.edu"
//                   required
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
//               <div className="relative">
//                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pl-11 pr-4 py-3.5 input-premium text-sm"
//                   placeholder="••••••••"
//                   required
//                 />
//               </div>

//               <div className="flex justify-center pt-1">
//                 <Link 
//                   to="/forgot-password" 
//                   className="text-[10px] font-bold text-slate-400 hover:text-blue-600 transition uppercase tracking-wider"
//                 >
//                   Forgot your password?
//                 </Link>
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3.5 btn-luxury mt-2 disabled:opacity-50 transition-all active:scale-95 shadow-lg"
//             >
//               {loading ? (
//                 <Loader2 className="animate-spin" size={18} />
//               ) : (
//                 <>Sign In <ChevronRight size={16} /></>
//               )}
//             </button>
//           </form>
//         </div>

//         <footer className="mt-12 text-center">
//           <p className="text-slate-400 text-[9px] font-bold tracking-[2px] uppercase">
//             © 2026 AMRIT CAMPUS
//           </p>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default Login;


/////
// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';
// import { Mail, Lock, ChevronRight, Loader2, ShieldCheck } from 'lucide-react';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const { signIn } = useAuth();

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
//         border: 1px solid rgba(255, 255, 255, 0.1);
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
//       }

//       .login-btn:hover {
//         background: #4f46e5;
//         transform: translateY(-2px);
//       }

//       .login-btn:disabled {
//         opacity: 0.6;
//         cursor: not-allowed;
//       }

//       .logo-container {
//         width: 90px;
//         height: 90px;
//         margin: 0 auto 20px;
//         background: white;
//         padding: 4px;
//         border-radius: 20px;
//         box-shadow: 0 10px 20px rgba(0,0,0,0.2);
//       }

//       .logo-img {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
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
//       const result = await signIn(email, password);
//       if (result.success) {
//         setTimeout(() => {
//           window.location.replace('/'); 
//         }, 500);
//       } else {
//         setError(result.error?.message || result.error || 'Invalid credentials');
//         setLoading(false);
//       }
//     } catch (err) {
//       setError('Connection failed. Please try again.');
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-wrapper px-4">
//       <div className="glass-card">
//         {/* Logo Section */}
//         <div className="text-center mb-8">
//           <div className="logo-container">
//             <img src="/logo.png" alt="Logo" className="logo-img" />
//           </div>
//           <h1 className="text-2xl font-extrabold text-white tracking-tight">AMRIT HOSTEL</h1>
//           <p className="text-slate-400 text-[10px] font-bold tracking-[3px] uppercase mt-1">Smart Gatepass System</p>
//         </div>

//         {/* Form Section */}
//         <form onSubmit={handleSubmit}>
//           {error && (
//             <div className="mb-6 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold text-center">
//               {error}
//             </div>
//           )}

//           <div className="input-group">
//             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
//             <input 
//               type="email" 
//               className="input-field" 
//               placeholder="Email Address"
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
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required 
//             />
//           </div>

//           <button type="submit" className="login-btn" disabled={loading}>
//             {loading ? <Loader2 className="animate-spin" size={20} /> : (
//               <>Sign In <ChevronRight size={18} /></>
//             )}
//           </button>
//         </form>

//         <div className="mt-8 text-center">
//           <Link to="/forgot-password" size={16} className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-indigo-400 transition-all">
//             Trouble logging in?
//           </Link>
//         </div>

//         <div className="mt-10 flex items-center justify-center gap-2 opacity-30">
//           <ShieldCheck className="text-white" size={14} />
//           <span className="text-[9px] text-white font-bold tracking-widest uppercase">Secured by Supabase</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



// ////////////////
// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom'; // useNavigate वापरणे कधीही चांगले
// import { useAuth } from '../hooks/useAuth';
// import { Mail, Lock, ChevronRight, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const { signIn } = useAuth();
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
//       const result = await signIn(email.trim(), password);
      
//       if (result.success) {
//         // Redirection logic
//         navigate('/');
//       } else {
//         // Handle Supabase 400 errors specifically
//         const msg = result.error?.message || result.error || 'Invalid credentials';
        
//         if (msg.includes('Email not confirmed')) {
//           setError('Email verification pending. Please check your inbox.');
//         } else if (msg.includes('invalid_credentials')) {
//           setError('Incorrect email or password.');
//         } else {
//           setError(msg);
//         }
//         setLoading(false);
//       }
//     } catch (err) {
//       setError('Connection failed. Please check your internet.');
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-wrapper px-4">
//       <div className="glass-card animate-in fade-in zoom-in duration-500">
//         {/* Logo Section */}
//         <div className="text-center mb-8">
//           <div className="logo-container">
//             <img src="/logo.png" alt="Logo" className="logo-img" />
//           </div>
//           <h1 className="text-2xl font-black text-white tracking-tighter italic">AMRIT <span className="text-indigo-400">HOSTEL</span></h1>
//           <p className="text-slate-500 text-[9px] font-bold tracking-[4px] uppercase mt-2 opacity-80">Smart Gatepass System</p>
//         </div>

//         {/* Form Section */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {error && (
//             <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-bold flex items-start gap-3 animate-in slide-in-from-top-2">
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


///UUUUUUUUUUUUUIIIIIIIIIIIIIII
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Mail, Lock, ChevronRight, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth(); // useAuth hook vaprun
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
      // signIn function hook madhun call karne
      const { data, error: signInError } = await signIn(email.trim(), password);
      
      if (signInError) {
        // Error handling
        if (signInError.message.includes('Email not confirmed')) {
          setError('Email verification pending. Please check your inbox.');
        } else if (signInError.message.includes('Invalid login credentials')) {
          setError('Incorrect email or password.');
        } else {
          setError(signInError.message);
        }
      } else if (data?.user) {
        // Jar login success jhala, tar thodya velat redirect karne (Session sync sathi)
        setTimeout(() => {
          navigate('/');
        }, 500);
      }
    } catch (err) {
      setError('Connection failed. Please check your internet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper px-4">
      <div className="glass-card">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="logo-container">
            {/* Logo path check kara - public folder madhye asava */}
            <img src="/logo.png" alt="Logo" className="logo-img" onError={(e) => e.target.src="https://api.dicebear.com/7.x/initials/svg?seed=AH"} />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tighter italic">AMRIT <span className="text-indigo-400">HOSTEL</span></h1>
          <p className="text-slate-500 text-[9px] font-bold tracking-[4px] uppercase mt-2 opacity-80">Smart Gatepass System</p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-bold flex items-start gap-3">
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
            {loading ? <Loader2 className="animate-spin" size={20} /> : (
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
          <span className="text-[8px] text-white font-bold tracking-[3px] uppercase italic">Military Grade Encryption</span>
        </div>
      </div>
    </div>
  );
};

export default Login;