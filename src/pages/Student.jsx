

// //////UUUUUUUUIIIIIIIIIIIIIIIIIII
// import React, { useState, useEffect, useCallback } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import { 
//   Plus, Calendar, MapPin, Clock, FileText, 
//   ChevronRight, ArrowUpRight, CheckCircle2, AlertCircle,
//   X, LogOut, Send, Loader2, Info, User, Zap
// } from 'lucide-react';
// import DownloadButton from '../components/DownloadButton';

// const StudentDashboard = () => {
//   const [loading, setLoading] = useState(false);
//   const [showForm, setShowForm] = useState(false);
//   const [studentData, setStudentData] = useState(null);
//   const [passes, setPasses] = useState([]);
  
//   const [formData, setFormData] = useState({
//     reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: ''
//   });

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
//       if (user) {
//         const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single();
//         setStudentData(profile);
        
//         const { data: passList } = await supabase.from('gate_passes')
//           .select('*')
//           .eq('user_id', user.id)
//           .order('created_at', { ascending: false });
//         setPasses(passList || []);
//       }
//     } catch (err) { console.error(err); } 
//     finally { setLoading(false); }
//   }, []);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const gpid = `GP-${Math.floor(1000 + Math.random() * 9000)}`;
//       const { error } = await supabase.from('gate_passes').insert([{
//         user_id: studentData.id,
//         gpid,
//         ...formData,
//         status: 'pending'
//       }]);
//       if (error) throw error;
//       alert("Gatepass request sent to Warden!");
//       setShowForm(false);
//       setFormData({ reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: '' });
//       fetchData();
//     } catch (err) { alert(err.message); }
//     finally { setLoading(false); }
//   };

//   const handleLogout = async () => {
//     if (window.confirm("Logout?")) { await supabase.auth.signOut(); window.location.href = '/'; }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-10">
      
//       <header className="relative bg-[#1E293B] text-white pt-10 pb-20 px-4 text-center">
//         <button onClick={handleLogout} className="absolute top-4 right-4 flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
//           Logout <LogOut size={14} />
//         </button>

//         <div className="flex justify-center mb-4">
//             <div className="w-16 h-16 rounded-2xl border-2 border-white/20 p-1 overflow-hidden bg-white/10">
//                 <img src={studentData?.photo_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${studentData?.name}`} className="w-full h-full object-cover rounded-xl" />
//             </div>
//         </div>

//         <h1 className="text-4xl font-serif italic mb-2 tracking-tight">Student Console</h1>
//         <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-8">{studentData?.name} • Room {studentData?.room_no}</p>

//         <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
//           <StatCard label="Total Passes" value={passes.length} border="border-blue-400" color="text-blue-500" />
//           <StatCard label="Approved" value={passes.filter(p => p.status === 'approved').length} border="border-emerald-400" color="text-emerald-500" />
//           <button onClick={() => setShowForm(true)} className="bg-blue-600 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase shadow-lg hover:bg-blue-700 text-white transition-all active:scale-95">
//             <Plus size={18} className="mb-1" /> New Gatepass
//           </button>
//           <div className="bg-white/10 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase border border-white/20">
//             <Zap size={18} className="mb-1 text-amber-400" /> {studentData?.course}
//           </div>
//         </div>
//       </header>

//       <main className="max-w-4xl mx-auto p-4 md:p-8 -mt-8 relative z-10">
//         <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
//           <div className="p-8 border-b border-slate-50 flex justify-between items-center">
//             <h3 className="text-xl font-black uppercase italic text-slate-800 flex items-center gap-2">
//               <FileText size={20} className="text-blue-500" /> My Pass History
//             </h3>
//           </div>

//           <div className="divide-y divide-slate-50">
//             {passes.map((p) => (
//               <div key={p.id} className="p-6 md:px-8 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/50 transition-all group">
//                 <div className="flex items-center gap-5">
//                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getStatusStyle(p.status)}`}>
//                     {p.status === 'approved' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
//                   </div>
//                   <div className="text-left">
//                     <div className="flex items-center gap-2">
//                       <span className="font-black text-sm uppercase tracking-tight text-slate-800">{p.destination}</span>
//                       <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 text-slate-500 rounded">#{p.gpid}</span>
//                     </div>
//                     <div className="flex items-center gap-3 mt-1">
//                       <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase">
//                         <Calendar size={12} /> {p.out_date}
//                       </div>
//                       <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase">
//                         <Info size={12} /> {p.reason}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <span className={`text-[9px] font-black uppercase px-4 py-2 rounded-full border-2 ${getStatusBadge(p.status)}`}>
//                     {p.status}
//                   </span>
                  
//                   {/* DOWNLOAD BUTTON INTEGRATION */}
//                   {p.status && ['approved', 'out'].includes(p.status.toLowerCase().trim()) ? (
//                     <div onClick={(e) => e.stopPropagation()}>
//                       <DownloadButton 
//                         pass={p} 
//                         studentName={studentData?.name} 
//                         wardenName="Hostel Warden" 
//                       />
//                     </div>
//                   ) : (
//                     <ChevronRight size={18} className="text-slate-300" />
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {passes.length === 0 && (
//             <div className="py-20 text-center">
//               <AlertCircle size={40} className="mx-auto text-slate-100 mb-4" />
//               <p className="text-slate-300 font-black uppercase tracking-[0.2em] text-[10px]">No gatepass requests yet.</p>
//             </div>
//           )}
//         </div>
//       </main>

//       {showForm && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowForm(false)}></div>
//           <div className="bg-white w-full max-w-lg rounded-[2.5rem] relative z-10 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
//             <div className="bg-slate-900 p-8 text-white relative">
//                 <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"><X size={20}/></button>
//                 <h2 className="text-2xl font-black uppercase italic tracking-tighter">New Pass Request</h2>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-8 grid grid-cols-2 gap-4 text-left">
//               <div className="col-span-2">
//                 <Input label="Destination" value={formData.destination} onChange={v => setFormData({...formData, destination: v})} />
//               </div>
//               <div className="col-span-2">
//                 <Input label="Reason for Leave" value={formData.reason} onChange={v => setFormData({...formData, reason: v})} />
//               </div>
//               <Input label="Out Date" type="date" value={formData.out_date} onChange={v => setFormData({...formData, out_date: v})} />
//               <Input label="Out Time" type="time" value={formData.out_time} onChange={v => setFormData({...formData, out_time: v})} />
//               <Input label="Expected In Date" type="date" value={formData.in_date} onChange={v => setFormData({...formData, in_date: v})} />
//               <Input label="Expected In Time" type="time" value={formData.in_time} onChange={v => setFormData({...formData, in_time: v})} />
              
//               <button disabled={loading} className="col-span-2 mt-4 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl flex justify-center items-center gap-2 hover:bg-black transition-all">
//                 {loading ? <Loader2 className="animate-spin" size={18}/> : <><Send size={16}/> Send Request</>}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const StatCard = ({ label, value, border, color }) => (
//   <div className={`bg-white rounded-xl p-3 border-t-4 ${border} text-center shadow-sm`}>
//     <p className="text-[9px] font-black text-slate-400 uppercase">{label}</p>
//     <p className={`text-2xl font-black ${color}`}>{value}</p>
//   </div>
// );

// const Input = ({ label, type="text", value, onChange }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-[9px] font-black text-slate-500 uppercase px-1">{label}</label>
//     <input required type={type} value={value} onChange={e => onChange(e.target.value)} 
//       className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-sm font-bold outline-none focus:border-blue-500 focus:bg-white transition-all" />
//   </div>
// );

// const getStatusStyle = (status) => {
//   if (status === 'approved') return 'bg-emerald-50 text-emerald-600';
//   if (status === 'pending') return 'bg-orange-50 text-orange-600';
//   return 'bg-blue-50 text-blue-600';
// };

// const getStatusBadge = (status) => {
//   const s = status ? status.toLowerCase().trim() : '';
//   if (s === 'approved') return 'border-emerald-100 text-emerald-600 bg-emerald-50/30';
//   if (s === 'pending') return 'border-orange-100 text-orange-600 bg-orange-50/30';
//   return 'border-blue-100 text-blue-600 bg-blue-50/30';
// };

// export default StudentDashboard;



import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { 
  Plus, Calendar, MapPin, Clock, FileText, 
  ChevronRight, ArrowUpRight, CheckCircle2, AlertCircle,
  X, LogOut, Send, Loader2, Info, User, Zap, Download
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
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single();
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
      alert("Gatepass request sent to Warden for approval!");
      setShowForm(false);
      setFormData({ reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: '' });
      fetchData();
    } catch (err) { alert(err.message); }
    finally { setLoading(false); }
  };

  const handleLogout = async () => {
    if (window.confirm("Logout karayche?")) { 
      await supabase.auth.signOut(); 
      window.location.href = '/'; 
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-10 text-left">
      
      {/* Header Section */}
      <header className="relative bg-[#1E293B] text-white pt-10 pb-20 px-4 text-center">
        <button onClick={handleLogout} className="absolute top-4 right-4 flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
          Logout <LogOut size={14} />
        </button>

        <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl border-2 border-white/20 p-1 overflow-hidden bg-white/10 shadow-2xl">
                <img 
                  src={studentData?.photo_url || `https://ui-avatars.com/api/?name=${studentData?.name}&background=random`} 
                  className="w-full h-full object-cover rounded-xl" 
                  alt="profile"
                />
            </div>
        </div>

        <h1 className="text-4xl font-serif italic mb-2 tracking-tight">Student Console</h1>
        <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-8">
          {studentData?.name || 'Loading...'} • Room {studentData?.room_no || 'N/A'}
        </p>

        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label="Total Passes" value={passes.length} border="border-blue-400" color="text-blue-500" />
          <StatCard label="Approved" value={passes.filter(p => p.status === 'approved').length} border="border-emerald-400" color="text-emerald-500" />
          <button onClick={() => setShowForm(true)} className="bg-blue-600 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase shadow-lg hover:bg-blue-700 text-white transition-all active:scale-95 group">
            <Plus size={18} className="mb-1 group-hover:rotate-90 transition-transform" /> New Gatepass
          </button>
          <div className="bg-white/10 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase border border-white/20">
            <Zap size={18} className="mb-1 text-amber-400" /> {studentData?.course || 'Student'}
          </div>
        </div>
      </header>

      {/* Pass History Main Section */}
      <main className="max-w-4xl mx-auto p-4 md:p-8 -mt-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white">
            <h3 className="text-xl font-black uppercase italic text-slate-800 flex items-center gap-2">
              <FileText size={20} className="text-blue-500" /> My Pass History
            </h3>
          </div>

          <div className="divide-y divide-slate-50">
            {passes.length > 0 ? (
              passes.map((p) => (
                <div key={p.id} className="p-6 md:px-8 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/50 transition-all group animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${getStatusStyle(p.status)}`}>
                      {p.status === 'approved' ? <CheckCircle2 size={24} /> : p.status === 'rejected' ? <X size={24} /> : <Clock size={24} />}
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
                    
                    {p.status && ['approved', 'out'].includes(p.status.toLowerCase().trim()) ? (
                      <div onClick={(e) => e.stopPropagation()}>
                        <DownloadButton 
                          pass={p} 
                          studentName={studentData?.name} 
                          wardenName="Hostel Warden" 
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full">
                        <ChevronRight size={18} className="text-slate-300" />
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle size={30} className="text-slate-200" />
                </div>
                <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">No gatepass records found</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* New Pass Request Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in" onClick={() => setShowForm(false)}></div>
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] relative z-10 shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="bg-slate-900 p-8 text-white relative">
                <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"><X size={20}/></button>
                <h2 className="text-2xl font-black uppercase italic tracking-tighter">Request Gatepass</h2>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Warden approval required</p>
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
              
              <button disabled={loading} className="col-span-2 mt-4 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl flex justify-center items-center gap-2 hover:bg-black transition-all active:scale-95">
                {loading ? <Loader2 className="animate-spin" size={18}/> : <><Send size={16}/> Submit Request</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-components
const StatCard = ({ label, value, border, color }) => (
  <div className={`bg-white rounded-xl p-3 border-t-4 ${border} text-center shadow-md`}>
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{label}</p>
    <p className={`text-2xl font-black ${color}`}>{value}</p>
  </div>
);

const Input = ({ label, type="text", value, onChange }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] font-black text-slate-500 uppercase px-1">{label}</label>
    <input 
      required 
      type={type} 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-sm font-bold outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm" 
    />
  </div>
);

// Helper Styles
const getStatusStyle = (status) => {
  const s = status ? status.toLowerCase().trim() : '';
  if (s === 'approved') return 'bg-emerald-50 text-emerald-600 border-emerald-100';
  if (s === 'pending') return 'bg-orange-50 text-orange-600 border-orange-100';
  if (s === 'rejected') return 'bg-rose-50 text-rose-600 border-rose-100';
  return 'bg-blue-50 text-blue-600 border-blue-100'; // for 'out' status
};

const getStatusBadge = (status) => {
  const s = status ? status.toLowerCase().trim() : '';
  if (s === 'approved') return 'border-emerald-100 text-emerald-600 bg-emerald-50/50';
  if (s === 'pending') return 'border-orange-100 text-orange-600 bg-orange-50/50';
  if (s === 'rejected') return 'border-rose-100 text-rose-600 bg-rose-50/50';
  return 'border-blue-100 text-blue-600 bg-blue-50/50';
};

export default StudentDashboard;