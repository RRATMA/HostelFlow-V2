// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { usePasses } from '../hooks/usePasses';
// import Navbar from '../components/Navbar';
// import StatCard from '../components/StatCard';
// import RequestForm from '../components/RequestForm';
// import DownloadButton from '../components/DownloadButton';
// import ProfileSettings from '../components/ProfileSettings';
// import { getStatusColor, formatDate } from '../utils/formatters';

// const Student = () => {
//   const { user, userProfile } = useAuth();
  
//   // refresh function add kele aahe jyamule manual reload garaj nahi
//   const { 
//     passes = [], 
//     loading: passesLoading, 
//     stats = { total: 0, pending: 0, approved: 0 }, 
//     createPass,
//     refresh 
//   } = usePasses(user?.id, 'student');
  
//   const [showRequestForm, setShowRequestForm] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [forceHideLoading, setForceHideLoading] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setForceHideLoading(true);
//     }, 2000);
//     return () => clearTimeout(timer);
//   }, [passesLoading]);

//   const handleSubmitRequest = async (formData) => {
//     setSubmitting(true);
//     try {
//       // Hook madhye createPass call hotoe
//       const result = await createPass(formData);
      
//       if (result.success) {
//         alert('✅ Gate pass request submitted successfully!');
//         setShowRequestForm(false);
//         if (refresh) refresh(); // List refresh kara
//       } else {
//         // Exact database error dakhva (e.g. RLS issues or missing GPID trigger)
//         alert(`❌ Database Error: ${result.error}`);
//       }
//     } catch (err) {
//       alert("❌ Critical Error: " + err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (passesLoading && !forceHideLoading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex flex-col">
//         <Navbar />
//         <div className="flex-1 flex flex-col items-center justify-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
//           <p className="mt-4 text-gray-500 font-medium">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Welcome Section */}
//         <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
//           <div>
//             <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">
//               Hello, {userProfile?.name || 'Student'}!
//             </h2>
//             {/* <p className="text-gray-500 mt-1">Manage your gate pass requests here.</p> */}
//           </div>
//           <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 hidden md:block">
//             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Student ID</span>
//             <p className="font-mono text-sm text-blue-600 font-bold">{user?.id?.slice(0, 12)}...</p>
//           </div>
//         </div>

//         {/* Statistics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <StatCard title="Total Requests" value={stats.total} icon="📋" color="blue" />
//           <StatCard title="Pending" value={stats.pending} icon="⏳" color="yellow" />
//           <StatCard title="Approved" value={stats.approved} icon="✅" color="green" />
//         </div>

//         {/* Action Buttons */}
//         <div className="mb-6 flex flex-wrap gap-4">
//           <button
//             onClick={() => { setShowRequestForm(!showRequestForm); setShowProfile(false); }}
//             className={`px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg ${
//               showRequestForm ? 'bg-gray-800 text-white' : 'bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1'
//             }`}
//           >
//             {showRequestForm ? '✕ Close Form' : '＋ New Gate Pass'}
//           </button>
          
//           <button
//             onClick={() => { setShowProfile(!showProfile); setShowRequestForm(false); }}
//             className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm"
//           >
//             {showProfile ? '✕ Close Settings' : '⚙️ Profile Settings'}
//           </button>
//         </div>

//         {/* Conditional Sections */}
//         {showProfile && (
//           <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
//             <ProfileSettings 
//               userId={user?.id} 
//               userProfile={userProfile}
//               onUpdate={() => { refresh(); setShowProfile(false); }}
//             />
//           </div>
//         )}

//         {showRequestForm && (
//           <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-blue-50 mb-8 animate-in fade-in zoom-in-95 duration-300">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-xl font-black text-gray-900 uppercase">Apply for Pass</h3>
//               <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">New Request</span>
//             </div>
//             <RequestForm onSubmit={handleSubmitRequest} loading={submitting} />
//           </div>
//         )}

//         {/* Pass History Table */}
//         <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
//           <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
//             <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Recent Activity</h3>
//             {passes.length > 0 && <span className="text-[10px] font-bold text-gray-400">{passes.length} Records Found</span>}
//           </div>

//           {!passes || passes.length === 0 ? (
//             <div className="text-center py-24 bg-white">
//               <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">📂</div>
//               <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">No history available</p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-100">
//                 <thead className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
//                   <tr>
//                     <th className="px-6 py-4 text-left">GPID / ID</th>
//                     <th className="px-6 py-4 text-left">Destination & Reason</th>
//                     <th className="px-6 py-4 text-left">Out Date</th>
//                     <th className="px-6 py-4 text-left">Status</th>
//                     <th className="px-6 py-4 text-center">Download</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-50">
//                   {passes.map((pass) => (
//                     <tr key={pass.id} className="hover:bg-blue-50/20 transition-colors">
//                       <td className="px-6 py-5 whitespace-nowrap">
//                         <span className="font-mono text-xs text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded-md">
//                           #{pass.gpid || pass.id.slice(0, 6).toUpperCase()}
//                         </span>
//                       </td>
//                       <td className="px-6 py-5">
//                         <p className="text-sm text-gray-800 font-black uppercase">{pass.destination}</p>
//                         <p className="text-xs text-gray-400 font-medium italic mt-0.5">{pass.reason}</p>
//                       </td>
//                       <td className="px-6 py-5 whitespace-nowrap">
//                         <p className="text-xs font-bold text-gray-700">{formatDate(pass.out_date)}</p>
//                         <p className="text-[10px] text-gray-400 uppercase font-black">{pass.out_time}</p>
//                       </td>
//                       <td className="px-6 py-5 whitespace-nowrap">
//                         <span className={`px-4 py-1.5 text-[9px] font-black uppercase rounded-full border shadow-sm ${getStatusColor(pass.status)}`}>
//                           {pass.status || 'PENDING'}
//                         </span>
//                       </td>
//                       <td className="px-6 py-5 whitespace-nowrap text-center">
//                         <DownloadButton pass={pass} studentName={userProfile?.name} />
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Student;




///////////////
// import React, { useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { usePasses } from '../hooks/usePasses';
// import Navbar from '../components/Navbar';
// import RequestForm from '../components/RequestForm';
// import DownloadButton from '../components/DownloadButton';
// import { getStatusColor, formatDate } from '../utils/formatters';

// const Student = () => {
//   const { user, userProfile } = useAuth();
//   const { passes, loading, stats, createPass } = usePasses(user?.id, 'student');
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleApply = async (data) => {
//     // ✅ Double-click रोखण्यासाठी पहिली स्टेप
//     if (isSubmitting) return;

//     setIsSubmitting(true);
//     const res = await createPass(data);
    
//     if (res.success) {
//       setIsFormOpen(false);
//     } else {
//       alert(`Submission Error: ${res.error}`);
//     }
//     setIsSubmitting(false);
//   };

//   if (loading) return (
//     <div className="h-screen w-full flex flex-col items-center justify-center bg-white">
//       <div className="w-10 h-10 border-[3px] border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//       <p className="mt-4 text-sm font-bold text-slate-400 uppercase tracking-widest italic">Syncing Dashboard</p>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#F8F9FB] text-[#1D1D1F] font-sans antialiased pb-20">
//       <Navbar />

//       <main className="max-w-6xl mx-auto px-6 py-12">
//         <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
//           <div>
//             <div className="flex items-center gap-2 mb-3">
//               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
//               <h2 className="text-emerald-600 font-bold text-[10px] uppercase tracking-[0.2em]">Live Student Portal</h2>
//             </div>
//             <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
//               Hello, <span className="text-slate-400 font-medium">{userProfile?.name?.split(' ')[0] || 'Student'}.</span>
//             </h1>
//           </div>
//           <button
//             onClick={() => setIsFormOpen(!isFormOpen)}
//             className={`px-10 py-4 rounded-2xl font-bold text-sm transition-all duration-300 shadow-xl active:scale-95 ${
//               isFormOpen ? 'bg-white text-black border-2 border-slate-100' : 'bg-slate-900 text-white hover:bg-black'
//             }`}
//           >
//             {isFormOpen ? '✕ Cancel' : '＋ New Gatepass'}
//           </button>
//         </header>

//         {/* Dynamic Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
//           {[
//             { label: 'Total Requests', value: stats.total, color: 'text-slate-900', bg: 'bg-white' },
//             { label: 'In Process', value: stats.pending, color: 'text-orange-500', bg: 'bg-orange-50/40' },
//             { label: 'Approved', value: stats.approved, color: 'text-emerald-600', bg: 'bg-emerald-50/40' }
//           ].map((s, idx) => (
//             <div key={idx} className={`${s.bg} p-8 rounded-[35px] border border-white shadow-sm ring-1 ring-slate-100`}>
//               <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-3">{s.label}</p>
//               <h3 className={`text-4xl font-black tracking-tighter ${s.color}`}>{s.value}</h3>
//             </div>
//           ))}
//         </div>

//         {/* Application Form Overlay */}
//         {isFormOpen && (
//           <div className="mb-16 bg-white p-8 md:p-12 rounded-[45px] shadow-2xl shadow-slate-200/50 border border-slate-100 animate-in fade-in zoom-in-95 duration-500">
//             <div className="max-w-2xl mx-auto">
//               <div className="text-center mb-10">
//                 <h3 className="text-2xl font-black tracking-tight mb-2">Gate Pass Application</h3>
//                 <p className="text-slate-400 text-sm font-medium">Please fill in the departure and return details.</p>
//               </div>
//               <RequestForm onSubmit={handleApply} loading={isSubmitting} />
//             </div>
//           </div>
//         )}

//         {/* Activity Log Table */}
//         <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
//           <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
//             <h3 className="font-bold text-slate-800 tracking-tight">Recent Activity</h3>
//             <div className="flex gap-2">
//                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
//                <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce delay-75"></div>
//                <div className="w-2 h-2 bg-blue-100 rounded-full animate-bounce delay-150"></div>
//             </div>
//           </div>
          
//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] bg-white">
//                   <th className="px-10 py-6">ID</th>
//                   <th className="px-10 py-6">Destination</th>
//                   <th className="px-10 py-6">Timeline</th>
//                   <th className="px-10 py-6 text-center">Status</th>
//                   <th className="px-10 py-6 text-right">Pass</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-50">
//                 {passes.map((p) => (
//                   <tr key={p.id} className="group hover:bg-slate-50/40 transition-all">
//                     <td className="px-10 py-8">
//                       <span className="font-mono text-[10px] bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg font-bold">
//                         #{p.gpid}
//                       </span>
//                     </td>
//                     <td className="px-10 py-8 font-bold text-slate-800">
//                       <p className="text-sm">{p.destination}</p>
//                       <p className="text-[10px] text-slate-400 font-medium uppercase mt-1 tracking-tight">{p.reason}</p>
//                     </td>
//                     <td className="px-10 py-8">
//                       <p className="text-sm font-bold text-slate-600">{formatDate(p.out_date)}</p>
//                       <p className="text-[10px] text-slate-400 font-medium">{p.out_time}</p>
//                     </td>
//                     <td className="px-10 py-8 text-center">
//                       <span className={`text-[9px] font-black uppercase px-4 py-2 rounded-full border-2 ${getStatusColor(p.status)}`}>
//                         {p.status}
//                       </span>
//                     </td>
//                     <td className="px-10 py-8 text-right">
//                       {['approved', 'out'].includes(p.status?.toLowerCase()) ? (
//                         <DownloadButton pass={p} studentName={userProfile?.name} />
//                       ) : (
//                         <div className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter italic">
//                           Awaiting Approval
//                         </div>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
            
//             {passes.length === 0 && (
//               <div className="py-32 text-center">
//                 <p className="text-slate-300 font-bold uppercase tracking-widest text-xs">Empty Database</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Student;


//////UUUUUUUUIIIIIIIIIIIIIIIIIII
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { 
  Plus, Calendar, MapPin, Clock, FileText, 
  ChevronRight, ArrowUpRight, CheckCircle2, AlertCircle,
  X, LogOut, Send, Loader2, Info, User, Zap
} from 'lucide-react';
import DownloadButton from '../components/DownloadButton';

const StudentDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [studentData, setStudentData] = useState(null);
  const [passes, setPasses] = useState([]);
  
  const [formData, setFormData] = useState({
    reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: ''
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single();
        setStudentData(profile);
        
        const { data: passList } = await supabase.from('gate_passes')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        setPasses(passList || []);
      }
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const gpid = `GP-${Math.floor(1000 + Math.random() * 9000)}`;
      const { error } = await supabase.from('gate_passes').insert([{
        user_id: studentData.id,
        gpid,
        ...formData,
        status: 'pending'
      }]);
      if (error) throw error;
      alert("Gatepass request sent to Warden!");
      setShowForm(false);
      setFormData({ reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: '' });
      fetchData();
    } catch (err) { alert(err.message); }
    finally { setLoading(false); }
  };

  const handleLogout = async () => {
    if (window.confirm("Logout?")) { await supabase.auth.signOut(); window.location.href = '/'; }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-10">
      
      <header className="relative bg-[#1E293B] text-white pt-10 pb-20 px-4 text-center">
        <button onClick={handleLogout} className="absolute top-4 right-4 flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
          Logout <LogOut size={14} />
        </button>

        <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl border-2 border-white/20 p-1 overflow-hidden bg-white/10">
                <img src={studentData?.photo_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${studentData?.name}`} className="w-full h-full object-cover rounded-xl" />
            </div>
        </div>

        <h1 className="text-4xl font-serif italic mb-2 tracking-tight">Student Console</h1>
        <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-8">{studentData?.name} • Room {studentData?.room_no}</p>

        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label="Total Passes" value={passes.length} border="border-blue-400" color="text-blue-500" />
          <StatCard label="Approved" value={passes.filter(p => p.status === 'approved').length} border="border-emerald-400" color="text-emerald-500" />
          <button onClick={() => setShowForm(true)} className="bg-blue-600 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase shadow-lg hover:bg-blue-700 text-white transition-all active:scale-95">
            <Plus size={18} className="mb-1" /> New Gatepass
          </button>
          <div className="bg-white/10 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase border border-white/20">
            <Zap size={18} className="mb-1 text-amber-400" /> {studentData?.course}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-8 -mt-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-black uppercase italic text-slate-800 flex items-center gap-2">
              <FileText size={20} className="text-blue-500" /> My Pass History
            </h3>
          </div>

          <div className="divide-y divide-slate-50">
            {passes.map((p) => (
              <div key={p.id} className="p-6 md:px-8 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/50 transition-all group">
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getStatusStyle(p.status)}`}>
                    {p.status === 'approved' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm uppercase tracking-tight text-slate-800">{p.destination}</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 text-slate-500 rounded">#{p.gpid}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase">
                        <Calendar size={12} /> {p.out_date}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase">
                        <Info size={12} /> {p.reason}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`text-[9px] font-black uppercase px-4 py-2 rounded-full border-2 ${getStatusBadge(p.status)}`}>
                    {p.status}
                  </span>
                  
                  {/* DOWNLOAD BUTTON INTEGRATION */}
                  {p.status && ['approved', 'out'].includes(p.status.toLowerCase().trim()) ? (
                    <div onClick={(e) => e.stopPropagation()}>
                      <DownloadButton 
                        pass={p} 
                        studentName={studentData?.name} 
                        wardenName="Hostel Warden" 
                      />
                    </div>
                  ) : (
                    <ChevronRight size={18} className="text-slate-300" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {passes.length === 0 && (
            <div className="py-20 text-center">
              <AlertCircle size={40} className="mx-auto text-slate-100 mb-4" />
              <p className="text-slate-300 font-black uppercase tracking-[0.2em] text-[10px]">No gatepass requests yet.</p>
            </div>
          )}
        </div>
      </main>

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowForm(false)}></div>
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] relative z-10 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
            <div className="bg-slate-900 p-8 text-white relative">
                <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"><X size={20}/></button>
                <h2 className="text-2xl font-black uppercase italic tracking-tighter">New Pass Request</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 grid grid-cols-2 gap-4 text-left">
              <div className="col-span-2">
                <Input label="Destination" value={formData.destination} onChange={v => setFormData({...formData, destination: v})} />
              </div>
              <div className="col-span-2">
                <Input label="Reason for Leave" value={formData.reason} onChange={v => setFormData({...formData, reason: v})} />
              </div>
              <Input label="Out Date" type="date" value={formData.out_date} onChange={v => setFormData({...formData, out_date: v})} />
              <Input label="Out Time" type="time" value={formData.out_time} onChange={v => setFormData({...formData, out_time: v})} />
              <Input label="Expected In Date" type="date" value={formData.in_date} onChange={v => setFormData({...formData, in_date: v})} />
              <Input label="Expected In Time" type="time" value={formData.in_time} onChange={v => setFormData({...formData, in_time: v})} />
              
              <button disabled={loading} className="col-span-2 mt-4 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl flex justify-center items-center gap-2 hover:bg-black transition-all">
                {loading ? <Loader2 className="animate-spin" size={18}/> : <><Send size={16}/> Send Request</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, border, color }) => (
  <div className={`bg-white rounded-xl p-3 border-t-4 ${border} text-center shadow-sm`}>
    <p className="text-[9px] font-black text-slate-400 uppercase">{label}</p>
    <p className={`text-2xl font-black ${color}`}>{value}</p>
  </div>
);

const Input = ({ label, type="text", value, onChange }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] font-black text-slate-500 uppercase px-1">{label}</label>
    <input required type={type} value={value} onChange={e => onChange(e.target.value)} 
      className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-sm font-bold outline-none focus:border-blue-500 focus:bg-white transition-all" />
  </div>
);

const getStatusStyle = (status) => {
  if (status === 'approved') return 'bg-emerald-50 text-emerald-600';
  if (status === 'pending') return 'bg-orange-50 text-orange-600';
  return 'bg-blue-50 text-blue-600';
};

const getStatusBadge = (status) => {
  const s = status ? status.toLowerCase().trim() : '';
  if (s === 'approved') return 'border-emerald-100 text-emerald-600 bg-emerald-50/30';
  if (s === 'pending') return 'border-orange-100 text-orange-600 bg-orange-50/30';
  return 'border-blue-100 text-blue-600 bg-blue-50/30';
};

export default StudentDashboard;