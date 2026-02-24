// import React, { useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { usePasses } from '../hooks/usePasses';
// import Navbar from '../components/Navbar';
// import { ShieldCheck, DoorOpen, Home, Loader2, AlertCircle } from 'lucide-react';
// import emailjs from '@emailjs/browser';

// const Guard = () => {
//   const { loading: authLoading } = useAuth();
//   // usePasses hook madhun functions ghetle
//   const { verifyPass, updateStatus, searchLoading } = usePasses();
  
//   const [gpid, setGpid] = useState('');
//   const [result, setResult] = useState(null);
//   const [actionLoading, setActionLoading] = useState(false);

//   // GPID verify karnyasathi function
//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!gpid.trim()) return;
//     const res = await verifyPass(gpid);
//     setResult(res.success ? res.data : { error: res.error });
//   };

//   // Exit ani Entry action handle karnyasathi function
//   const handleAction = async (type) => {
//     setActionLoading(true);
//     const nextStatus = type === 'exit' ? 'out' : 'completed';
    
//     try {
//       // 1. Database update kara
//       const res = await updateStatus(result.id, nextStatus, type);
      
//       if (res.success) {
//         // 2. EmailJS Notification (Warden wala template vaprun)
//         const emailParams = {
//           parent_name: result.users?.parent_name || "Parent",
//           student_name: result.users?.name,
//           parent_email: result.users?.parent_email,
//           // Warden template madhle status variable ithe dynamic kele
//           status: type === 'exit' ? "EXITED from Hostel" : "RETURNED to Hostel Safely",
//           destination: result.destination,
//           time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//         };

//         await emailjs.send(
//           "service_lklhmps",      // Tumcha Service ID
//           "template_r8r94f8",      // Tumcha Working Warden Template ID
//           emailParams,
//           "n1VUJUSNKnim4ndVq"      // Tumcha Public Key
//         ).catch(err => console.error("Email Notification Error:", err));

//         // 3. Success Alert ani UI Clean up
//         alert(`✅ Movement Recorded: ${type.toUpperCase()}`);
//         setResult(null);
//         setGpid('');
//       } else {
//         alert("❌ Failed to update status. Try again.");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("System Error!");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   if (authLoading) return (
//     <div className="h-screen flex items-center justify-center bg-white">
//       <Loader2 className="animate-spin text-indigo-600" size={40} />
//       <span className="ml-3 font-bold text-slate-500 uppercase tracking-widest text-xs">Security Terminal Loading...</span>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#FBFBFE]">
//       <Navbar />
//       <div className="max-w-2xl mx-auto px-6 py-12">
//         <div className="text-center mb-10">
//           <ShieldCheck className="mx-auto text-indigo-600 mb-4" size={48} />
//           <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter">Guard Dashboard</h2>
//           <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2">Scan GPID for Entry/Exit</p>
//         </div>

//         {/* Search Bar */}
//         <form onSubmit={handleSearch} className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
//           <input 
//             className="flex-1 p-4 outline-none font-bold uppercase text-xs tracking-widest" 
//             placeholder="ENTER GPID (e.g. GP-2026...)" 
//             value={gpid} 
//             onChange={e => setGpid(e.target.value)} 
//           />
//           <button 
//             disabled={searchLoading}
//             className="bg-slate-900 text-white px-8 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition"
//           >
//             {searchLoading ? <Loader2 className="animate-spin" size={16} /> : 'Verify'}
//           </button>
//         </form>

//         {/* Result Card */}
//         {result && (
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-300">
//             {result.error ? (
//               <div className="p-12 text-center text-rose-500 font-black flex flex-col items-center gap-4">
//                 <AlertCircle size={40} /> 
//                 <p className="uppercase tracking-widest text-xs">{result.error}</p>
//               </div>
//             ) : (
//               <div className="p-10">
//                 <div className="flex items-center gap-6 mb-8">
//                   <div className="w-20 h-20 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center text-3xl font-bold">
//                     {result.users?.name?.charAt(0)}
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">{result.users?.name}</h3>
//                     <p className="text-indigo-600 font-black text-[10px] uppercase tracking-widest">
//                       Room {result.users?.room_no} • {result.gpid}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mb-8">
//                   <div className="p-4 bg-slate-50 rounded-2xl">
//                     <p className="text-[9px] font-black text-slate-400 uppercase">Reason</p>
//                     <p className="text-xs font-bold text-slate-700">{result.reason}</p>
//                   </div>
//                   <div className="p-4 bg-slate-50 rounded-2xl">
//                     <p className="text-[9px] font-black text-slate-400 uppercase">Destination</p>
//                     <p className="text-xs font-bold text-slate-700">{result.destination}</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <button 
//                     disabled={result.status !== 'approved' || actionLoading}
//                     onClick={() => handleAction('exit')}
//                     className="flex-1 bg-slate-900 text-white py-6 rounded-[1.2rem] font-black text-[10px] uppercase tracking-widest disabled:opacity-20 hover:shadow-lg transition-all"
//                   >
//                     <DoorOpen className="inline mb-1 mr-2" size={18} /> Confirm Out
//                   </button>
//                   <button 
//                     disabled={result.status !== 'out' || actionLoading}
//                     onClick={() => handleAction('entry')}
//                     className="flex-1 bg-emerald-600 text-white py-6 rounded-[1.2rem] font-black text-[10px] uppercase tracking-widest disabled:opacity-20 hover:shadow-lg transition-all"
//                   >
//                     <Home className="inline mb-1 mr-2" size={18} /> Confirm In
//                   </button>
//                 </div>
                
//                 {actionLoading && (
//                   <p className="text-center mt-6 text-[9px] font-black text-indigo-500 animate-pulse uppercase tracking-[0.2em]">
//                     Processing & Sending Email...
//                   </p>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Guard;


// import React, { useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { usePasses } from '../hooks/usePasses';
// import Navbar from '../components/Navbar';
// import { ShieldCheck, DoorOpen, Home, Loader2, AlertCircle, MailCheck } from 'lucide-react';
// import emailjs from '@emailjs/browser';

// const Guard = () => {
//   const { loading: authLoading } = useAuth();
//   const { verifyPass, updateStatus, searchLoading } = usePasses();
  
//   const [gpid, setGpid] = useState('');
//   const [result, setResult] = useState(null);
//   const [actionLoading, setActionLoading] = useState(false);

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!gpid.trim()) return;
//     setResult(null);
//     const res = await verifyPass(gpid.trim().toUpperCase());
//     setResult(res.success ? res.data : { error: res.error });
//   };

//   const handleAction = async (type) => {
//     if (!result) return;
//     setActionLoading(true);
    
//     const nextStatus = type === 'exit' ? 'out' : 'completed';
    
//     try {
//       // 1. Update Database (Supabase)
//       const res = await updateStatus(result.id, nextStatus, type);
      
//       if (res.success) {
//         // 2. EmailJS Notification Logic
//         const std = result.users; // Database मधून आलेली विद्यार्थी माहिती
        
//         if (std?.parent_email) {
//           const emailParams = {
//             parent_name: std.parent_name || "Parent",
//             student_name: std.name || "Student",
//             parent_email: std.parent_email,
//             status: type === 'exit' ? "निर्गमन (EXITED)" : "आगमन (RETURNED)",
//             destination: result.destination || "Not Specified",
//             time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
//           };

//           await emailjs.send(
//             "service_lklhmps", 
//             "template_kvt720o", 
//             emailParams,
//             "n1VUJUSNKnim4ndVq"
//           ).then(() => {
//             console.log("Email sent successfully!");
//           }).catch(err => {
//             console.error("EmailJS Error:", err);
//           });
//         }

//         alert(`यशस्वी: विद्यार्थी ${type === 'exit' ? 'बाहेर गेला' : 'परत आला'} आहे.`);
//         setResult(null);
//         setGpid('');
//       }
//     } catch (err) {
//       console.error(err);
//       alert("System Error!");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   if (authLoading) return (
//     <div className="h-screen flex items-center justify-center bg-white italic font-black text-slate-400">
//        <Loader2 className="animate-spin mr-2" /> LOADING TERMINAL...
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#F8FAFC]">
//       <Navbar />
//       <div className="max-w-2xl mx-auto px-6 py-12">
//         <div className="text-center mb-10">
//           <ShieldCheck className="mx-auto text-slate-900 mb-2" size={48} />
//           <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase">Security Gate</h2>
//           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Guardian Protocol Active</p>
//         </div>

//         {/* Search Input */}
//         <form onSubmit={handleSearch} className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-xl border border-slate-100">
//           <input 
//             className="flex-1 p-4 outline-none font-bold uppercase text-xs tracking-widest" 
//             placeholder="Scan Gatepass ID" 
//             value={gpid} 
//             onChange={e => setGpid(e.target.value)} 
//           />
//           <button className="bg-slate-900 text-white px-8 rounded-xl font-black text-[10px] uppercase tracking-widest">
//             {searchLoading ? <Loader2 className="animate-spin" size={16} /> : 'Verify'}
//           </button>
//         </form>

//         {/* Info Card */}
//         {result && (
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-50 overflow-hidden">
//             {result.error ? (
//               <div className="p-16 text-center text-rose-500 font-black uppercase text-xs tracking-widest flex flex-col items-center gap-4">
//                 <AlertCircle size={40} /> {result.error}
//               </div>
//             ) : (
//               <div className="p-10">
//                 <div className="flex items-center gap-6 mb-8">
//                   <div className="w-20 h-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center text-3xl font-black shadow-lg shadow-indigo-100">
//                     {result.users?.name?.[0]}
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">{result.users?.name}</h3>
//                     <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Room {result.users?.room_no} • {result.gpid}</p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mb-8">
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                     <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Destination</p>
//                     <p className="text-xs font-bold text-slate-700">{result.destination}</p>
//                   </div>
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                     <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Parent Contact</p>
//                     <p className="text-xs font-bold text-slate-700">{result.users?.parent_mobile || 'N/A'}</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <button 
//                     disabled={result.status !== 'approved' || actionLoading}
//                     onClick={() => handleAction('exit')}
//                     className="flex-1 bg-slate-900 text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest flex flex-col items-center gap-2 disabled:opacity-20"
//                   >
//                     <DoorOpen size={20} /> Confirm Exit
//                   </button>
//                   <button 
//                     disabled={result.status !== 'out' || actionLoading}
//                     onClick={() => handleAction('entry')}
//                     className="flex-1 bg-emerald-500 text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest flex flex-col items-center gap-2 disabled:opacity-20"
//                   >
//                     <Home size={20} /> Confirm Entry
//                   </button>
//                 </div>
                
//                 {actionLoading && (
//                   <p className="text-center mt-6 text-[9px] font-black text-indigo-500 animate-pulse uppercase tracking-widest">
//                     Updating Database & Sending Notification...
//                   </p>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Guard;




//////////////////
// import React, { useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { usePasses } from '../hooks/usePasses';
// import Navbar from '../components/Navbar';
// import { ShieldCheck, DoorOpen, Home, Loader2, AlertCircle, Search } from 'lucide-react';
// import emailjs from '@emailjs/browser';

// const Guard = () => {
//   const { loading: authLoading } = useAuth();
//   const { verifyPass, updateStatus, searchLoading } = usePasses(null, 'guard');
  
//   const [gpid, setGpid] = useState('');
//   const [result, setResult] = useState(null);
//   const [actionLoading, setActionLoading] = useState(false);

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!gpid.trim()) return;
//     setResult(null);
//     const res = await verifyPass(gpid.trim().toUpperCase());
//     setResult(res.success ? res.data : { error: res.error });
//   };

//   const handleAction = async (type) => {
//     if (!result) return;
//     setActionLoading(true);
    
//     const nextStatus = type === 'exit' ? 'out' : 'completed';
    
//     try {
//       // 1. Update Supabase Database
//       const res = await updateStatus(result.id, nextStatus, type);
      
//       if (res.success) {
//         // 2. EmailJS Notification (Zero Skip Logic)
//         const std = result.users; 
        
//         if (std?.parent_email) {
//           const emailParams = {
//             parent_name: std.parent_name || "Parent/Guardian",
//             student_name: std.name || "Student",
//             parent_email: std.parent_email,
//             action: type === 'exit' ? "EXITED" : "RETURNED",
//             timestamp: new Date().toLocaleString('en-IN', { 
//               dateStyle: 'medium', 
//               timeStyle: 'short' 
//             }),
//             gpid: result.gpid || "N/A",
//             destination: result.destination || "Not Specified",
//             return_time: `${result.return_date} ${result.return_time}`
//           };

//           await emailjs.send(
//             "service_lklhmps", 
//             "template_kvt720o", 
//             emailParams,
//             "n1VUJUSNKnim4ndVq"
//           ).then(() => console.log("Notification Sent"));
//         }

//         // 3. English Success Popup
//         alert(`TERMINAL SUCCESS: Student ${type === 'exit' ? 'Exit' : 'Entry'} recorded.`);
//         setResult(null);
//         setGpid('');
//       }
//     } catch (err) {
//       console.error(err);
//       alert("SYSTEM ERROR: Failed to update status.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   if (authLoading) return (
//     <div className="h-screen flex items-center justify-center bg-white italic font-black text-slate-400">
//         <Loader2 className="animate-spin mr-2" /> LOADING GUARD TERMINAL...
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#F8FAFC]">
//       <Navbar />
//       <div className="max-w-2xl mx-auto px-6 py-12">
//         <div className="text-center mb-10">
//           <ShieldCheck className="mx-auto text-slate-900 mb-2" size={48} />
//           <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase underline decoration-indigo-500">Security Terminal</h2>
//           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Authorized Access Only</p>
//         </div>

//         {/* Scan/Search Section */}
//         <form onSubmit={handleSearch} className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-2xl border border-slate-100">
//           <div className="flex-1 flex items-center px-4">
//             <Search size={18} className="text-slate-400 mr-2" />
//             <input 
//               className="w-full p-4 outline-none font-bold uppercase text-sm tracking-widest placeholder:text-slate-300" 
//               placeholder="ENTER GATEPASS ID (GP-...)" 
//               value={gpid} 
//               onChange={e => setGpid(e.target.value)} 
//             />
//           </div>
//           <button 
//             type="submit"
//             disabled={searchLoading}
//             className="bg-slate-900 text-white px-10 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50"
//           >
//             {searchLoading ? <Loader2 className="animate-spin" size={16} /> : 'Verify'}
//           </button>
//         </form>

//         {/* Verification Result Card */}
//         {result && (
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-50 overflow-hidden animate-in fade-in zoom-in duration-300">
//             {result.error ? (
//               <div className="p-16 text-center text-rose-500 font-black uppercase text-xs tracking-widest flex flex-col items-center gap-4">
//                 <AlertCircle size={40} className="animate-bounce" /> {result.error}
//               </div>
//             ) : (
//               <div className="p-10">
//                 <div className="flex items-center gap-6 mb-8">
//                   <div className="w-20 h-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center text-3xl font-black shadow-lg">
//                     {result.users?.name?.[0]}
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">{result.users?.name}</h3>
//                     <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
//                         Room {result.users?.room_no} • {result.gpid}
//                     </p>
//                     <span className={`inline-block mt-2 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter ${
//                         result.status === 'approved' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
//                     }`}>
//                         Status: {result.status}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mb-8">
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                     <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Destination</p>
//                     <p className="text-xs font-bold text-slate-700">{result.destination}</p>
//                   </div>
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                     <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Parent Contact</p>
//                     <p className="text-xs font-bold text-slate-700">{result.users?.parent_mobile || 'No Contact'}</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <button 
//                     disabled={result.status !== 'approved' || actionLoading}
//                     onClick={() => handleAction('exit')}
//                     className="flex-1 bg-slate-900 text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest flex flex-col items-center gap-2 disabled:opacity-20 hover:scale-[1.02] transition-transform"
//                   >
//                     <DoorOpen size={20} /> Confirm Exit
//                   </button>
//                   <button 
//                     disabled={result.status !== 'out' || actionLoading}
//                     onClick={() => handleAction('entry')}
//                     className="flex-1 bg-emerald-500 text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest flex flex-col items-center gap-2 disabled:opacity-20 hover:scale-[1.02] transition-transform"
//                   >
//                     <Home size={20} /> Confirm Entry
//                   </button>
//                 </div>
                
//                 {actionLoading && (
//                   <div className="flex items-center justify-center gap-2 mt-6">
//                     <Loader2 className="animate-spin text-indigo-500" size={14} />
//                     <p className="text-[9px] font-black text-indigo-500 uppercase tracking-widest">
//                       Processing Data & Notifying Parent...
//                     </p>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Guard;





///UUUUUUUUUUUUUUUUUUUUUUUUUIIIIIIIIIIIIIII
// import React, { useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { usePasses } from '../hooks/usePasses';
// import Navbar from '../components/Navbar';
// import { ShieldCheck, DoorOpen, Home, Loader2, AlertCircle, Search, CheckCircle2 } from 'lucide-react';
// import emailjs from '@emailjs/browser';

// const Guard = () => {
//   const { loading: authLoading } = useAuth();
  
//   // ERROR FIX: Jar {} mule error yet asel, tar [] vaprun bagha.
//   // Mi khali Object destructuring vaparli aahe, tumchya hook nusar check kara.
//   const hookData = usePasses(null, 'guard');
  
//   // Safely getting functions from hook (Handles both Array and Object returns)
//   const verifyPass = hookData?.verifyPass || hookData?.[0];
//   const updateStatus = hookData?.updateStatus || hookData?.[1];
//   const searchLoading = hookData?.searchLoading || hookData?.[2];

//   const [gpid, setGpid] = useState('');
//   const [result, setResult] = useState(null);
//   const [actionLoading, setActionLoading] = useState(false);

//   // 1. Verification Logic
//   const handleSearch = async (e) => {
//     e.preventDefault();
//     const cleanId = gpid.trim().toUpperCase();
//     if (!cleanId) return;
    
//     // Check if verifyPass is actually a function before calling
//     if (typeof verifyPass !== 'function') {
//       console.error("Hook Error: verifyPass is not a function. Check usePasses.js exports.");
//       setResult({ error: "System Configuration Error: Hook mismatch." });
//       return;
//     }

//     setResult(null);
//     try {
//       const res = await verifyPass(cleanId);
//       if (res.success && res.data) {
//         setResult(res.data);
//       } else {
//         setResult({ error: res.error || "Gatepass not found." });
//       }
//     } catch (err) {
//       console.error("Search Error:", err);
//       setResult({ error: "Connection Error. Database unreachable." });
//     }
//   };

//   // 2. Action Logic (Exit/Entry)
//   const handleAction = async (type) => {
//     if (!result || !result.id) return;
//     setActionLoading(true);
    
//     const nextStatus = type === 'exit' ? 'out' : 'completed';
    
//     try {
//       const res = await updateStatus(result.id, nextStatus, type);
      
//       if (res.success) {
//         const std = result.users || result.user; 
        
//         if (std?.parent_email) {
//           const emailParams = {
//             parent_name: std.parent_name || "Parent/Guardian",
//             student_name: std.name || "Student",
//             parent_email: std.parent_email,
//             action: type === 'exit' ? "EXITED FROM HOSTEL" : "RETURNED TO HOSTEL",
//             timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
//             gpid: result.gpid,
//             destination: result.destination || "Local",
//             return_time: result.return_date ? `${result.return_date} ${result.return_time || ''}` : "N/A"
//           };

//           emailjs.send("service_lklhmps", "template_kvt720o", emailParams, "n1VUJUSNKnim4ndVq")
//             .catch(e => console.error("EmailJS Error:", e));
//         }

//         alert(`SUCCESS: ${std?.name || 'Student'} ${type.toUpperCase()} recorded.`);
//         setResult(null);
//         setGpid('');
//       }
//     } catch (err) {
//       alert("SYSTEM ERROR: Action failed.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   if (authLoading) return (
//     <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
//         <Loader2 className="animate-spin mr-2 text-indigo-600" /> <span className="font-black text-slate-400 italic">INITIALIZING TERMINAL...</span>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] font-sans">
//       <Navbar />
      
//       <div className="max-w-2xl mx-auto px-6 py-12">
//         {/* Header */}
//         <div className="text-center mb-10">
//           <div className="bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
//             <ShieldCheck className="text-white" size={32} />
//           </div>
//           <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase underline decoration-indigo-500 underline-offset-8">Security Terminal</h2>
//           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-4">HostelFlow Pro Secure Access</p>
//         </div>

//         {/* Search Bar */}
//         <form onSubmit={handleSearch} className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-2xl border border-slate-100">
//           <div className="flex-1 flex items-center px-4">
//             <Search size={18} className="text-slate-400 mr-2" />
//             <input 
//               className="w-full p-4 outline-none font-bold uppercase text-sm tracking-widest text-slate-700 placeholder:text-slate-300" 
//               placeholder="ENTER GPID (GP...)" 
//               value={gpid} 
//               onChange={e => setGpid(e.target.value)} 
//             />
//           </div>
//           <button 
//             type="submit"
//             disabled={searchLoading}
//             className="bg-slate-900 text-white px-10 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50"
//           >
//             {searchLoading ? <Loader2 className="animate-spin" size={16} /> : 'Verify'}
//           </button>
//         </form>

//         {/* Results */}
//         {result && (
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-50 overflow-hidden">
//             {result.error ? (
//               <div className="p-16 text-center text-rose-500 font-black uppercase text-xs tracking-widest flex flex-col items-center gap-4">
//                 <AlertCircle size={40} className="animate-bounce" /> {result.error}
//               </div>
//             ) : (
//               <div className="p-10">
//                 <div className="flex items-center gap-6 mb-8">
//                   <div className="w-20 h-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center text-3xl font-black">
//                     {(result.users || result.user)?.name?.[0]}
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">
//                         {(result.users || result.user)?.name}
//                     </h3>
//                     <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
//                         Room {(result.users || result.user)?.room_no} • {result.gpid}
//                     </p>
//                     <span className={`inline-block mt-2 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter ${
//                         result.status === 'approved' ? 'bg-emerald-100 text-emerald-600' : 
//                         result.status === 'out' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
//                     }`}>
//                         Status: {result.status}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mb-8">
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                     <p className="text-[8px] font-black text-slate-400 uppercase mb-1 tracking-tighter">Destination</p>
//                     <p className="text-sm font-bold text-slate-700 truncate">{result.destination}</p>
//                   </div>
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                     <p className="text-[8px] font-black text-slate-400 uppercase mb-1 tracking-tighter">Parent Contact</p>
//                     <p className="text-sm font-bold text-slate-700">{(result.users || result.user)?.parent_mobile || 'N/A'}</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <button 
//                     disabled={result.status !== 'approved' || actionLoading}
//                     onClick={() => handleAction('exit')}
//                     className="flex-1 bg-slate-900 text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest flex flex-col items-center gap-2 disabled:opacity-20 hover:scale-[1.02] transition-transform shadow-xl"
//                   >
//                     <DoorOpen size={20} /> Confirm Exit
//                   </button>
//                   <button 
//                     disabled={result.status !== 'out' || actionLoading}
//                     onClick={() => handleAction('entry')}
//                     className="flex-1 bg-emerald-500 text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest flex flex-col items-center gap-2 disabled:opacity-20 hover:scale-[1.02] transition-transform shadow-xl"
//                   >
//                     <Home size={20} /> Confirm Entry
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Guard;


import React, { useState } from 'react';
import { usePasses } from '../hooks/usePasses';
import Navbar from '../components/Navbar';
import emailjs from '@emailjs/browser';
import { 
  ShieldCheck, 
  DoorOpen, 
  Home, 
  Loader2, 
  Search, 
  Mail, 
  User, 
  MapPin, 
  AlertTriangle 
} from 'lucide-react';

const Guard = () => {
  const { verifyPass, updateStatus } = usePasses(null, 'guard');
  const [gpid, setGpid] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!gpid.trim()) return;
    
    setLoading(true);
    setResult(null);
    try {
      const res = await verifyPass(gpid);
      if (res.success) {
        setResult(res.data);
      } else {
        setResult({ error: res.error });
      }
    } catch (err) {
      setResult({ error: "System Connection Error" });
    } finally {
      setLoading(false);
    }
  };

  const processAction = async (type) => {
    if (!result?.id) return;
    
    setActionLoading(true);
    const nextStatus = type === 'exit' ? 'out' : 'completed';
    
    try {
      const res = await updateStatus(result.id, nextStatus);
      
      if (res.success) {
        // --- EMAIL SENDING LOGIC ---
        const student = result.users;
        const targetEmail = student?.parent_email || student?.email;

        if (targetEmail) {
          const emailParams = {
            student_name: student?.name || "Student",
            parent_email: targetEmail,
            action: type === 'exit' ? "EXITED from Hostel" : "RETURNED to Hostel",
            timestamp: new Date().toLocaleString('en-IN', { hour12: true }),
            gpid: result.gpid,
            destination: result.destination || "Not Specified"
          };

          // EmailJS Send
          await emailjs.send(
            "service_lklhmps", 
            "template_kvt720o", 
            emailParams, 
            "n1VUJUSNKnim4ndVq"
          );
        }

        alert(`✅ ${type.toUpperCase()} recorded and notification sent to Parent!`);
        setResult(null);
        setGpid('');
      } else {
        alert("❌ Error: " + res.error);
      }
    } catch (err) {
      alert("❌ Critical Error: " + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="bg-black w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black tracking-tighter italic uppercase text-slate-900">
            Guard Terminal
          </h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
            Gate Pass Verification & Logs
          </p>
        </div>

        {/* Search Box */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-xl border border-slate-100">
          <div className="flex-1 flex items-center px-4">
            <Search size={20} className="text-slate-300 mr-2" />
            <input 
              className="w-full p-4 outline-none font-bold uppercase text-sm" 
              placeholder="Enter Student GPID..." 
              value={gpid} 
              onChange={e => setGpid(e.target.value)} 
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-black text-white px-8 rounded-xl font-black text-[10px] uppercase flex items-center gap-2 hover:bg-slate-800 transition-all"
          >
            {loading ? <Loader2 className="animate-spin" size={16} /> : 'Verify'}
          </button>
        </form>

        {/* Result Card */}
        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            {result.error ? (
              <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-red-50 text-center">
                <AlertTriangle className="text-red-500 mx-auto mb-3" size={40} />
                <p className="text-red-500 font-black uppercase text-xs tracking-widest">{result.error}</p>
              </div>
            ) : (
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-50 overflow-hidden">
                <div className="p-8">
                  {/* Student Header */}
                  <div className="flex items-center gap-5 mb-8 bg-slate-900 p-6 rounded-3xl text-white">
                    <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center text-xl font-black">
                      {result.users?.name?.[0]}
                    </div>
                    <div>
                      <h2 className="text-xl font-black uppercase italic leading-none">{result.users?.name}</h2>
                      <p className="text-[10px] font-bold text-indigo-300 mt-1 uppercase">
                        {result.gpid} • Room {result.users?.room_no}
                      </p>
                    </div>
                    <div className="ml-auto">
                      <span className="bg-white/10 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter">
                        {result.status}
                      </span>
                    </div>
                  </div>

                  {/* Info Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3 border border-slate-100">
                      <MapPin size={18} className="text-slate-400" />
                      <div>
                        <p className="text-[8px] font-black text-slate-400 uppercase">Destination</p>
                        <p className="text-xs font-bold text-slate-700">{result.destination}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3 border border-slate-100">
                      <Mail size={18} className="text-slate-400" />
                      <div>
                        <p className="text-[8px] font-black text-slate-400 uppercase">Parent Email</p>
                        <p className="text-xs font-bold text-slate-700 truncate">{result.users?.parent_email || 'Not Provided'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <button 
                      onClick={() => processAction('exit')}
                      disabled={result.status !== 'approved' || actionLoading}
                      className="flex-1 bg-slate-900 text-white py-5 rounded-2xl font-black uppercase text-[10px] flex flex-col items-center gap-2 hover:bg-slate-800 disabled:opacity-20 transition-all shadow-lg"
                    >
                      <DoorOpen size={24} /> 
                      {actionLoading ? 'Processing...' : 'Confirm Exit'}
                    </button>
                    
                    <button 
                      onClick={() => processAction('entry')}
                      disabled={result.status !== 'out' || actionLoading}
                      className="flex-1 bg-emerald-500 text-white py-5 rounded-2xl font-black uppercase text-[10px] flex flex-col items-center gap-2 hover:bg-emerald-600 disabled:opacity-20 transition-all shadow-lg"
                    >
                      <Home size={24} /> 
                      {actionLoading ? 'Processing...' : 'Confirm Entry'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Guard;