
// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import { useAuth } from '../hooks/useAuth';
// import { 
//   Users, LayoutDashboard, Download, X, Loader2, Clock, LogOut, Search, FileText,
//   Home, UserPlus, Shield, BarChart3, QrCode, Plus, Trash2, Edit3, 
//   CheckCircle, XCircle, BedDouble, UploadCloud, Bell, Menu, Camera, FileSpreadsheet, Printer, Phone, User as UserIcon, Check, X as CloseIcon,
//   ArrowUpRight, ArrowDownLeft, CalendarDays, Filter, MoreVertical
// } from 'lucide-react';

// const Admin = () => {
//   const { user, signOut } = useAuth();
//   const [isSyncing, setIsSyncing] = useState(true);
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [loading, setLoading] = useState(false);
//   const [passes, setPasses] = useState([]);
//   const [rooms, setRooms] = useState([]);
//   const [usersList, setUsersList] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [modalType, setModalType] = useState(''); 
//   const [printTarget, setPrintTarget] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
  
//   const [formData, setFormData] = useState({ 
//     id: null, name: '', email: '', role: 'student', 
//     room_no: '', phone: '', gender: 'male', password: '', avatar_url: '',
//     capacity: '', filled: ''
//   });
  
//   const [imageFile, setImageFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [toast, setToast] = useState({ show: false, message: '' });

//   const showSuccess = (msg) => {
//     setToast({ show: true, message: msg });
//     setTimeout(() => setToast({ show: false, message: '' }), 3000);
//   };

//   // Logic for Exports
//   const exportData = (type, format) => {
//     const dataToExport = type === 'users' ? usersList : (type === 'rooms' ? rooms : passes);
//     if (!dataToExport.length) return alert("No data available to export");
    
//     if (format === 'csv') {
//       const headers = Object.keys(dataToExport[0]).join(",");
//       const rows = dataToExport.map(row => Object.values(row).map(v => `"${v}"`).join(",")).join("\n");
//       const link = document.createElement("a");
//       link.href = `data:text/csv;charset=utf-8,${encodeURI(headers + "\n" + rows)}`;
//       link.download = `HostelFlow_${type}_Report.csv`;
//       link.click();
//     } else {
//       setPrintTarget(type);
//       setTimeout(() => { window.print(); setPrintTarget(null); }, 500);
//     }
//   };

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const { data: pData } = await supabase
//         .from('gate_passes')
//         .select(`*, users!gate_passes_user_id_fkey (*)`)
//         .order('created_at', { ascending: false });
        
//       const { data: rData } = await supabase.from('rooms').select('*').order('room_no', { ascending: true });
//       const { data: uData } = await supabase.from('users').select('*').order('name', { ascending: true });
      
//       setPasses(pData || []);
//       setRooms(rData || []);
//       setUsersList(uData || []);
//     } catch (err) { console.error("Fetch Error:", err); } finally { setLoading(false); }
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsSyncing(false), 800);
//     if (!isSyncing) fetchData();
//     return () => clearTimeout(timer);
//   }, [isSyncing, fetchData]);

//   const summary = useMemo(() => {
//     const today = new Date().toISOString().split('T')[0];
//     return {
//       students: usersList.filter(u => u.role === 'student').length,
//       staffWarden: usersList.filter(u => ['warden', 'staff', 'guard'].includes(u.role)).length,
//       pending: passes.filter(p => p.status === 'pending').length,
//       beds: rooms.reduce((acc, r) => acc + (Math.max(0, parseInt(r.capacity || 0) - parseInt(r.filled || 0))), 0),
//       todaysPasses: passes.filter(p => p.created_at?.startsWith(today)).length,
//       totalOut: passes.filter(p => ['approved', 'out'].includes(p.status)).length,
//       totalIn: passes.filter(p => p.status === 'returned').length,
//     };
//   }, [usersList, passes, rooms]);

//   const handleStatusUpdate = async (passId, newStatus) => {
//     setLoading(true);
//     try {
//       const { error } = await supabase.from('gate_passes').update({ status: newStatus }).eq('id', passId);
//       if (error) throw error;
//       showSuccess(`Pass ${newStatus} successfully!`);
//       fetchData();
//     } catch (err) { alert(err.message); } finally { setLoading(false); }
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       let avatarUrl = formData.avatar_url;
//       if (imageFile) {
//         const fileName = `profile_${Date.now()}`;
//         const { error: upErr } = await supabase.storage.from('avatars').upload(fileName, imageFile);
//         if (!upErr) avatarUrl = supabase.storage.from('avatars').getPublicUrl(fileName).data.publicUrl;
//       }

//       if (modalType === 'room') {
//         await supabase.from('rooms').upsert({ 
//           room_no: formData.room_no, 
//           capacity: parseInt(formData.capacity), 
//           filled: parseInt(formData.filled || 0), 
//           ...(formData.id && { id: formData.id }) 
//         });
//       } else {
//         let uId = formData.id;
//         if (!uId) {
//           const { data, error: authErr } = await supabase.auth.signUp({ 
//             email: formData.email, password: formData.password, 
//             options: { data: { full_name: formData.name, role: formData.role } } 
//           });
//           if (authErr) throw authErr;
//           uId = data.user.id;
//         }
//         await supabase.from('users').upsert({ 
//           id: uId, name: formData.name, email: formData.email, role: formData.role, 
//           room_no: formData.room_no || null, phone: formData.phone, 
//           gender: formData.gender, avatar_url: avatarUrl 
//         });
//       }
//       showSuccess("Database Sync Complete!");
//       setShowModal(false);
//       setImagePreview(null);
//       setImageFile(null);
//       fetchData();
//     } catch (err) { alert(err.message); } finally { setLoading(false); }
//   };

//   const deleteRecord = async (table, id) => {
//     if (window.confirm("Confirm deletion? This will remove all associated data.")) {
//       const { error } = await supabase.from(table).delete().eq('id', id);
//       if (error) alert(error.message);
//       else { showSuccess("Record Purged"); fetchData(); }
//     }
//   };

//   if (isSyncing) return (
//     <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0F172A]">
//       <div className="h-1 w-48 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 animate-progress"></div></div>
//       <p className="mt-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Syncing Hostelflow</p>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row overflow-x-hidden font-sans">
//       <style>{`
//         @media print { .no-print { display: none !important; } .print-only { display: block !important; visibility: visible !important; } body { background: white !important; padding: 0 !important; } .printable-table { width: 100%; border-collapse: collapse; margin-top: 20px; } .printable-table th, .printable-table td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-size: 10px; } .printable-table th { background-color: #f1f5f9 !important; -webkit-print-color-adjust: exact; } }
//         .animate-progress { animation: progress 2s infinite ease-in-out; width: 100%; transform-origin: 0% 50%; }
//         @keyframes progress { 0% { transform: scaleX(0); } 50% { transform: scaleX(0.7); } 100% { transform: scaleX(1); } }
//       `}</style>

//       {/* Sidebar - Advanced UI */}
//       <aside className={`no-print ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:sticky top-0 left-0 z-[100] w-72 bg-[#0F172A] text-white flex flex-col p-6 h-screen transition-transform duration-500`}>
//         <div className="mb-10 px-2 flex items-center gap-3">
//           <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20"><QrCode size={20}/></div>
//           <div><h1 className="font-black text-lg leading-none tracking-tight">HostelFlow</h1><span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">Management v2.0</span></div>
//         </div>
//         <nav className="flex-1 space-y-2">
//           <SidebarBtn active={activeTab === 'dashboard'} icon={<LayoutDashboard size={18}/>} label="Overview" onClick={() => setActiveTab('dashboard')} />
//           <SidebarBtn active={activeTab === 'gatepass'} icon={<Shield size={18}/>} label="Gate Passes" badge={summary.pending} onClick={() => setActiveTab('gatepass')} />
//           <SidebarBtn active={activeTab === 'staff'} icon={<Users size={18}/>} label="User Records" onClick={() => setActiveTab('staff')} />
//           <SidebarBtn active={activeTab === 'rooms'} icon={<Home size={18}/>} label="Room Inventory" onClick={() => setActiveTab('rooms')} />
//           <SidebarBtn active={activeTab === 'reports'} icon={<BarChart3 size={18}/>} label="Data Center" onClick={() => setActiveTab('reports')} />
//         </nav>
//         <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
//            <div className="flex items-center gap-3 px-2">
//               <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold">{user?.email?.[0].toUpperCase()}</div>
//               <div className="overflow-hidden"><p className="text-[10px] font-bold truncate opacity-60">{user?.email}</p></div>
//            </div>
//            <button onClick={signOut} className="w-full flex items-center justify-center gap-2 py-3.5 bg-rose-500/10 text-rose-400 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all"><LogOut size={14}/> Terminal Logout</button>
//         </div>
//       </aside>

//       <main className="flex-1 p-4 lg:p-8 space-y-6">
//         <header className="no-print flex justify-between items-center bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-100">
//            <div className="flex items-center gap-4">
//               <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-3 bg-slate-50 rounded-2xl"><Menu size={20}/></button>
//               <div><h2 className="text-xl font-black text-slate-800 tracking-tight capitalize">{activeTab}</h2><p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">System Root / {activeTab}</p></div>
//            </div>
//            {toast.show && <div className="bg-emerald-500 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-emerald-200 animate-in fade-in zoom-in">{toast.message}</div>}
//         </header>

//         {/* Dashboard Content */}
//         {activeTab === 'dashboard' && (
//           <div className="space-y-6 no-print">
//             <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//               <StatCard label="Total Students" value={summary.students} icon={<Users/>} color="text-indigo-600 bg-indigo-50" />
//               <StatCard label="Pending Action" value={summary.pending} icon={<Clock/>} color="text-rose-600 bg-rose-50" />
//               <StatCard label="Available Beds" value={summary.beds} icon={<BedDouble/>} color="text-emerald-600 bg-emerald-50" />
//               <StatCard label="Staff Count" value={summary.staffWarden} icon={<Shield/>} color="text-amber-600 bg-amber-50" />
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
//                   <div className="flex justify-between items-center mb-8"><h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Recent Movements</h3><button onClick={() => setActiveTab('gatepass')} className="text-[10px] font-black text-indigo-600 uppercase">View All</button></div>
//                   <div className="space-y-4">
//                     {passes.slice(0, 5).map(p => (
//                       <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                         <div className="flex items-center gap-4">
//                           <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-[10px] font-black border border-slate-100">GP</div>
//                           <div><p className="text-xs font-black text-slate-800">{p.users?.name || 'Unknown'}</p><p className="text-[9px] font-bold text-slate-400 uppercase">{p.destination}</p></div>
//                         </div>
//                         <span className={`text-[8px] font-black px-2.5 py-1 rounded-lg uppercase ${p.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>{p.status}</span>
//                       </div>
//                     ))}
//                   </div>
//                </div>
//                <div className="bg-[#0F172A] p-8 rounded-[3rem] text-white shadow-xl flex flex-col justify-between">
//                   <div><h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Daily Snapshot</h3>
//                     <div className="space-y-6">
//                       <SnapshotRow label="Passes Issued Today" value={summary.todaysPasses} /><SnapshotRow label="Students Outside" value={summary.totalOut} /><SnapshotRow label="Students Inside" value={summary.totalIn} />
//                     </div>
//                   </div>
//                   <button onClick={() => exportData('passes', 'pdf')} className="mt-8 w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Generate PDF Report</button>
//                </div>
//             </div>
//           </div>
//         )}

//         {/* Gatepass Approvals */}
//         {activeTab === 'gatepass' && (
//           <div className="space-y-4 no-print">
//             {passes.filter(p => p.status === 'pending').map(pass => (
//               <div key={pass.id} className="p-8 bg-white border border-slate-100 rounded-[3rem] flex flex-col md:flex-row md:items-center justify-between gap-6">
//                 <div className="flex items-center gap-6">
//                   <div className="h-16 w-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center font-black text-slate-300 overflow-hidden border border-slate-100">
//                     {pass.users?.avatar_url ? <img src={pass.users.avatar_url} className="w-full h-full object-cover" /> : 'GP'}
//                   </div>
//                   <div><h4 className="text-lg font-black text-slate-800 leading-tight uppercase">{pass.users?.name}</h4><p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-1">{pass.destination} • {pass.reason}</p></div>
//                 </div>
//                 <div className="flex gap-3">
//                   <button onClick={() => handleStatusUpdate(pass.id, 'approved')} className="px-10 py-4 bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-emerald-100 flex items-center gap-2"><Check size={16}/> Approve</button>
//                   <button onClick={() => handleStatusUpdate(pass.id, 'rejected')} className="px-10 py-4 bg-rose-50 text-rose-500 rounded-2xl text-[10px] font-black uppercase flex items-center gap-2"><CloseIcon size={16}/> Reject</button>
//                 </div>
//               </div>
//             ))}
//             {passes.filter(p => p.status === 'pending').length === 0 && <div className="py-20 text-center border-2 border-dashed border-slate-200 rounded-[3rem] text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Zero Pending Requests</div>}
//           </div>
//         )}

//         {/* User Directory */}
//         {activeTab === 'staff' && (
//           <div className="space-y-6 no-print">
//             <div className="flex flex-col md:flex-row gap-4 justify-between">
//                <div className="relative flex-1 max-w-md"><Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-14 pr-6 py-4 bg-white rounded-2xl border border-slate-100 text-xs font-bold outline-none" /></div>
//                <button onClick={() => {setModalType('staff'); setFormData({id:null, name:'', email:'', role:'student', password:'', gender:'male', phone:''}); setShowModal(true)}} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><Plus size={16}/> Register User</button>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                {usersList.filter(u => u.name?.toLowerCase().includes(searchQuery.toLowerCase())).map(u => (
//                  <div key={u.id} className="p-6 bg-white border border-slate-100 rounded-[2.5rem] group hover:border-indigo-200 transition-all">
//                     <div className="flex justify-between items-start mb-6">
//                        <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center font-black text-slate-300">{u.avatar_url ? <img src={u.avatar_url} className="w-full h-full object-cover" /> : u.name?.[0]}</div>
//                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                           <button onClick={() => {setModalType('staff'); setFormData(u); setShowModal(true)}} className="p-2 text-slate-400 hover:text-indigo-600"><Edit3 size={14}/></button>
//                           <button onClick={() => deleteRecord('users', u.id)} className="p-2 text-slate-400 hover:text-rose-500"><Trash2 size={14}/></button>
//                        </div>
//                     </div>
//                     <h4 className="font-black text-slate-800 text-sm">{u.name}</h4><p className="text-[10px] font-bold text-slate-400 mb-4">{u.email}</p>
//                     <div className="flex items-center justify-between pt-4 border-t border-slate-50"><span className="text-[8px] font-black px-2 py-1 bg-indigo-50 text-indigo-500 rounded-md uppercase">{u.role}</span><span className="text-[9px] font-black text-slate-800 flex items-center gap-1"><Home size={10}/> {u.room_no || 'NA'}</span></div>
//                  </div>
//                ))}
//             </div>
//           </div>
//         )}

//         {/* Room Inventory */}
//         {activeTab === 'rooms' && (
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6 no-print">
//             <div onClick={() => {setModalType('room'); setFormData({id:null, room_no:'', capacity:'', filled:0}); setShowModal(true)}} className="p-10 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 text-slate-300 group transition-all">
//               <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all"><Plus size={24}/></div><span className="text-[10px] font-black uppercase mt-4 tracking-widest">Add New Unit</span>
//             </div>
//             {rooms.map(r => (
//               <div key={r.id} className="p-8 bg-white border border-slate-100 rounded-[3rem] shadow-sm">
//                 <div className="flex justify-between items-center mb-6"><h4 className="text-2xl font-black text-slate-800 tracking-tighter">Room {r.room_no}</h4><button onClick={() => {setModalType('room'); setFormData(r); setShowModal(true)}} className="text-slate-300 hover:text-indigo-600"><MoreVertical size={18}/></button></div>
//                 <div className="space-y-4"><div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all duration-1000 ${r.filled >= r.capacity ? 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.4)]' : 'bg-indigo-500'}`} style={{width: `${(r.filled/r.capacity)*100}%`}}></div></div><div className="flex justify-between"><p className="text-[10px] font-black text-slate-400 uppercase">Occupancy</p><p className="text-xs font-black text-slate-800">{r.filled} / {r.capacity}</p></div></div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Data Center / Reports Area */}
//         {activeTab === 'reports' && (
//           <div className="space-y-10">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 no-print">
//               <ReportActionCard title="User Database" desc="Export all registered members." onCSV={() => exportData('users', 'csv')} onPDF={() => exportData('users', 'pdf')} icon={<Users className="text-indigo-600"/>} />
//               <ReportActionCard title="Inventory Audit" desc="Real-time occupancy status." onCSV={() => exportData('rooms', 'csv')} onPDF={() => exportData('rooms', 'pdf')} icon={<Home className="text-amber-600"/>} />
//               <ReportActionCard title="Gate Passes History" desc="History of all gate passes." onCSV={() => exportData('passes', 'csv')} onPDF={() => exportData('passes', 'pdf')} icon={<Shield className="text-emerald-600"/>} />
//             </div>
//             {/* Hidden Print Only Template */}
//             <div className="hidden print-only p-8 bg-white min-h-screen">
//                <div className="flex justify-between items-center border-b-4 border-slate-900 pb-6 mb-8"><div><h1 className="text-3xl font-black uppercase">HostelFlow Report</h1><p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Status: Verified | Date: {new Date().toLocaleString()}</p></div></div>
//                {printTarget === 'users' && <table className="printable-table"><thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Room</th></tr></thead><tbody>{usersList.map(u => (<tr key={u.id}><td>{u.name}</td><td>{u.role}</td><td>{u.email}</td><td>{u.room_no}</td></tr>))}</tbody></table>}
//                {printTarget === 'rooms' && <table className="printable-table"><thead><tr><th>Room</th><th>Capacity</th><th>Filled</th><th>Status</th></tr></thead><tbody>{rooms.map(r => (<tr key={r.id}><td>{r.room_no}</td><td>{r.capacity}</td><td>{r.filled}</td><td>{r.filled >= r.capacity ? 'FULL' : 'OK'}</td></tr>))}</tbody></table>}
//                {printTarget === 'passes' && <table className="printable-table"><thead><tr><th>Student</th><th>Destination</th><th>Reason</th><th>Status</th></tr></thead><tbody>{passes.map(p => (<tr key={p.id}><td>{p.users?.name}</td><td>{p.destination}</td><td>{p.reason}</td><td>{p.status}</td></tr>))}</tbody></table>}
//             </div>
//           </div>
//         )}
//       </main>

//       {/* Advanced Modal System - No Input Missing */}
//       {showModal && (
//         <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 overflow-y-auto">
//           <div className="bg-white w-full max-w-2xl rounded-[3.5rem] p-10 lg:p-14 shadow-2xl relative animate-in zoom-in duration-300">
            
//             {/* Top Close Button */}
//             <button onClick={() => setShowModal(false)} className="absolute top-10 right-10 p-3 bg-slate-50 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-2xl transition-all">
//               <X size={20}/>
//             </button>

//             <h3 className="text-3xl font-black text-slate-800 tracking-tighter mb-10 uppercase">Update Registry</h3>
//             <form onSubmit={handleFormSubmit} className="space-y-6">
//               {modalType === 'staff' ? (
//                 <>
//                   <div className="flex justify-center mb-8">
//                     <label className="relative cursor-pointer group">
//                       <div className="w-24 h-24 rounded-[2rem] bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">{imagePreview || formData.avatar_url ? <img src={imagePreview || formData.avatar_url} className="w-full h-full object-cover" /> : <Camera className="text-slate-300"/>}</div>
//                       <input type="file" className="hidden" onChange={(e) => { const f = e.target.files[0]; if(f){setImageFile(f); setImagePreview(URL.createObjectURL(f));}}} />
//                     </label>
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <InputGroup label="Full Name" value={formData.name} onChange={v => setFormData({...formData, name:v})} required />
//                     <InputGroup label="Email Address" type="email" value={formData.email} onChange={v => setFormData({...formData, email:v})} required />
//                     <div className="space-y-2"><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">System Role</label><select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold border-none outline-none text-xs"><option value="student">Student</option><option value="warden">Warden</option><option value="guard">Security Staff</option></select></div>
//                     <InputGroup label="Room No" value={formData.room_no} onChange={v => setFormData({...formData, room_no:v})} />
//                     <InputGroup label="Phone Number" value={formData.phone} onChange={v => setFormData({...formData, phone:v})} />
//                     <div className="space-y-2"><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label><div className="flex gap-2">{['male', 'female'].map(g => (<button key={g} type="button" onClick={() => setFormData({...formData, gender:g})} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase transition-all ${formData.gender === g ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}>{g}</button>))}</div></div>
//                   </div>
//                   {!formData.id && <InputGroup label="Set Password" type="password" value={formData.password} onChange={v => setFormData({...formData, password:v})} required />}
//                 </>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="md:col-span-2"><InputGroup label="Room Identity" value={formData.room_no} onChange={v => setFormData({...formData, room_no:v})} required /></div>
//                   <InputGroup label="Total Capacity" type="number" value={formData.capacity} onChange={v => setFormData({...formData, capacity:v})} required />
//                   <InputGroup label="Currently Filled" type="number" value={formData.filled} onChange={v => setFormData({...formData, filled:v})} />
//                 </div>
//               )}
              
//               {/* Bottom Buttons - Added Cancel */}
//               <div className="flex gap-4 pt-6">
//                 <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-5 bg-slate-50 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-[10px]">Close Window</button>
//                 <button disabled={loading} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-indigo-100">{loading ? <Loader2 className="animate-spin mx-auto"/> : 'Commit Changes'}</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // UI Components
// const SidebarBtn = ({ active, label, icon, onClick, badge }) => (
//   <button onClick={onClick} className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 ${active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20 translate-x-2' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
//     <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">{icon} {label}</div>
//     {badge > 0 && <span className="bg-rose-500 text-white text-[9px] px-2 py-0.5 rounded-lg animate-pulse">{badge}</span>}
//   </button>
// );

// const StatCard = ({ label, value, icon, color }) => (
//   <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex items-center gap-4 shadow-sm hover:translate-y-[-2px] transition-transform">
//     <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
//     <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p><h4 className="text-xl font-black text-slate-800 tracking-tighter">{value}</h4></div>
//   </div>
// );

// const SnapshotRow = ({ label, value }) => (
//   <div className="flex justify-between items-center border-b border-white/5 pb-4"><p className="text-[10px] font-bold text-slate-500 uppercase">{label}</p><p className="text-xl font-black">{value}</p></div>
// );

// const ReportActionCard = ({ title, desc, onCSV, onPDF, icon }) => (
//   <div className="p-8 bg-white border border-slate-100 rounded-[3rem] text-center shadow-sm hover:border-indigo-200 transition-all group">
//     <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">{icon}</div>
//     <h4 className="font-black text-xs uppercase mb-1">{title}</h4><p className="text-[10px] text-slate-400 mb-6 uppercase px-2">{desc}</p>
//     <div className="flex gap-2">
//       <button onClick={onCSV} className="flex-1 py-3 bg-slate-50 text-slate-500 rounded-xl text-[9px] font-black uppercase border border-slate-100 hover:bg-slate-100">CSV</button>
//       <button onClick={onPDF} className="flex-1 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-indigo-100 hover:bg-indigo-700 flex items-center justify-center gap-2"><Printer size={12}/> PDF</button>
//     </div>
//   </div>
// );

// const InputGroup = ({ label, type="text", value, onChange, required=false }) => (
//   <div className="space-y-2">
//     <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
//     <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required} className="w-full bg-slate-50 p-4 rounded-2xl font-bold text-xs border-none outline-none focus:ring-2 focus:ring-indigo-500/20" />
//   </div>
// );

// export default Admin;



















import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../hooks/useAuth';
import { 
  Users, LayoutDashboard, Download, X, Loader2, Clock, LogOut, Search, FileText,
  Home, UserPlus, Shield, BarChart3, QrCode, Plus, Trash2, Edit3, 
  CheckCircle, XCircle, BedDouble, UploadCloud, Bell, Menu, Camera, FileSpreadsheet, Printer, Phone, User as UserIcon, Check, X as CloseIcon,
  ArrowUpRight, ArrowDownLeft, CalendarDays, Filter, MoreVertical
} from 'lucide-react';

const Admin = () => {
  const { user, signOut } = useAuth();
  const [isSyncing, setIsSyncing] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [passes, setPasses] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [attendance, setAttendance] = useState([]); // Attendance logic sathi
  const [showModal, setShowModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [modalType, setModalType] = useState(''); 
  const [printTarget, setPrintTarget] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [formData, setFormData] = useState({ 
    id: null, name: '', email: '', role: 'student', 
    room_no: '', phone: '', gender: 'male', password: '', avatar_url: '',
    capacity: '', filled: '', parent_email: '' // Added parent_email
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  const showSuccess = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  // Logic for Exports
  const exportData = (type, format) => {
    const dataToExport = type === 'users' ? usersList : (type === 'rooms' ? rooms : (type === 'attendance' ? attendance : passes));
    if (!dataToExport.length) return alert("No data available to export");
    
    if (format === 'csv') {
      const headers = Object.keys(dataToExport[0]).join(",");
      const rows = dataToExport.map(row => Object.values(row).map(v => `"${v}"`).join(",")).join("\n");
      const link = document.createElement("a");
      link.href = `data:text/csv;charset=utf-8,${encodeURI(headers + "\n" + rows)}`;
      link.download = `HostelFlow_${type}_Report.csv`;
      link.click();
    } else {
      setPrintTarget(type);
      setTimeout(() => { window.print(); setPrintTarget(null); }, 500);
    }
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];

      const { data: pData } = await supabase
        .from('gate_passes')
        .select(`*, users!gate_passes_user_id_fkey (*)`)
        .order('created_at', { ascending: false });
        
      const { data: rData } = await supabase.from('rooms').select('*').order('room_no', { ascending: true });
      const { data: uData } = await supabase.from('users').select('*').order('name', { ascending: true });
      
      // Attendance fetch logic
      const { data: aData } = await supabase.from('attendance').select('*').eq('date', today);
      
      setPasses(pData || []);
      setRooms(rData || []);
      setUsersList(uData || []);
      setAttendance(aData || []);
    } catch (err) { console.error("Fetch Error:", err); } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsSyncing(false), 800);
    if (!isSyncing) fetchData();
    return () => clearTimeout(timer);
  }, [isSyncing, fetchData]);

  const summary = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const totalStudents = usersList.filter(u => u.role === 'student').length;
    const presentCount = attendance.filter(a => a.status === 'present').length;

    return {
      students: totalStudents,
      present: presentCount,
      absent: totalStudents - presentCount,
      staffWarden: usersList.filter(u => ['warden', 'staff', 'guard'].includes(u.role)).length,
      pending: passes.filter(p => p.status === 'pending').length,
      beds: rooms.reduce((acc, r) => acc + (Math.max(0, parseInt(r.capacity || 0) - parseInt(r.filled || 0))), 0),
      todaysPasses: passes.filter(p => p.created_at?.startsWith(today)).length,
      totalOut: passes.filter(p => ['approved', 'out'].includes(p.status)).length,
      totalIn: passes.filter(p => p.status === 'returned').length,
    };
  }, [usersList, passes, rooms, attendance]);

  const handleStatusUpdate = async (passId, newStatus) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('gate_passes').update({ status: newStatus }).eq('id', passId);
      if (error) throw error;
      
      // EMAIL & SMS LOGIC TRIGGER POINT (Optional Integrate EmailJS here)
      // if (newStatus === 'approved') sendEmailToParent(passId);

      showSuccess(`Pass ${newStatus} successfully!`);
      fetchData();
    } catch (err) { alert(err.message); } finally { setLoading(false); }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let avatarUrl = formData.avatar_url;
      if (imageFile) {
        const fileName = `profile_${Date.now()}`;
        const { error: upErr } = await supabase.storage.from('avatars').upload(fileName, imageFile);
        if (!upErr) avatarUrl = supabase.storage.from('avatars').getPublicUrl(fileName).data.publicUrl;
      }

      if (modalType === 'room') {
        await supabase.from('rooms').upsert({ 
          room_no: formData.room_no, 
          capacity: parseInt(formData.capacity), 
          filled: parseInt(formData.filled || 0), 
          ...(formData.id && { id: formData.id }) 
        });
      } else {
        let uId = formData.id;
        if (!uId) {
          const { data, error: authErr } = await supabase.auth.signUp({ 
            email: formData.email, password: formData.password, 
            options: { data: { full_name: formData.name, role: formData.role } } 
          });
          if (authErr) throw authErr;
          uId = data.user.id;
        }
        await supabase.from('users').upsert({ 
          id: uId, name: formData.name, email: formData.email, role: formData.role, 
          room_no: formData.room_no || null, phone: formData.phone, 
          gender: formData.gender, avatar_url: avatarUrl,
          parent_email: formData.parent_email // Save parent email
        });
      }
      showSuccess("Database Sync Complete!");
      setShowModal(false);
      setImagePreview(null);
      setImageFile(null);
      fetchData();
    } catch (err) { alert(err.message); } finally { setLoading(false); }
  };

  const deleteRecord = async (table, id) => {
    if (window.confirm("Confirm deletion? This will remove all associated data.")) {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) alert(error.message);
      else { showSuccess("Record Purged"); fetchData(); }
    }
  };

  if (isSyncing) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0F172A]">
      <div className="h-1 w-48 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 animate-progress"></div></div>
      <p className="mt-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Syncing Hostelflow</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row overflow-x-hidden font-sans">
      <style>{`
        @media print { .no-print { display: none !important; } .print-only { display: block !important; visibility: visible !important; } body { background: white !important; padding: 0 !important; } .printable-table { width: 100%; border-collapse: collapse; margin-top: 20px; } .printable-table th, .printable-table td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-size: 10px; } .printable-table th { background-color: #f1f5f9 !important; -webkit-print-color-adjust: exact; } }
        .animate-progress { animation: progress 2s infinite ease-in-out; width: 100%; transform-origin: 0% 50%; }
        @keyframes progress { 0% { transform: scaleX(0); } 50% { transform: scaleX(0.7); } 100% { transform: scaleX(1); } }
      `}</style>

      {/* Sidebar */}
      <aside className={`no-print ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:sticky top-0 left-0 z-[100] w-72 bg-[#0F172A] text-white flex flex-col p-6 h-screen transition-transform duration-500`}>
        <div className="mb-10 px-2 flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20"><QrCode size={20}/></div>
          <div><h1 className="font-black text-lg leading-none tracking-tight">HostelFlow</h1><span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">Management v2.0</span></div>
        </div>
        <nav className="flex-1 space-y-2">
          <SidebarBtn active={activeTab === 'dashboard'} icon={<LayoutDashboard size={18}/>} label="Overview" onClick={() => setActiveTab('dashboard')} />
          <SidebarBtn active={activeTab === 'gatepass'} icon={<Shield size={18}/>} label="Gate Passes" badge={summary.pending} onClick={() => setActiveTab('gatepass')} />
          <SidebarBtn active={activeTab === 'staff'} icon={<Users size={18}/>} label="User Records" onClick={() => setActiveTab('staff')} />
          <SidebarBtn active={activeTab === 'rooms'} icon={<Home size={18}/>} label="Room Inventory" onClick={() => setActiveTab('rooms')} />
          <SidebarBtn active={activeTab === 'reports'} icon={<BarChart3 size={18}/>} label="Data Center" onClick={() => setActiveTab('reports')} />
        </nav>
        <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
           <div className="flex items-center gap-3 px-2">
              <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold">{user?.email?.[0].toUpperCase()}</div>
              <div className="overflow-hidden"><p className="text-[10px] font-bold truncate opacity-60">{user?.email}</p></div>
           </div>
           <button onClick={signOut} className="w-full flex items-center justify-center gap-2 py-3.5 bg-rose-500/10 text-rose-400 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all"><LogOut size={14}/> Terminal Logout</button>
        </div>
      </aside>

      <main className="flex-1 p-4 lg:p-8 space-y-6">
        <header className="no-print flex justify-between items-center bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-100">
           <div className="flex items-center gap-4">
              <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-3 bg-slate-50 rounded-2xl"><Menu size={20}/></button>
              <div><h2 className="text-xl font-black text-slate-800 tracking-tight capitalize">{activeTab}</h2><p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">System Root / {activeTab}</p></div>
           </div>
           {toast.show && <div className="bg-emerald-500 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-emerald-200 animate-in fade-in zoom-in">{toast.message}</div>}
        </header>

        {/* Dashboard Content with Attendance Stats */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 no-print">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Live Present" value={summary.present} icon={<CheckCircle/>} color="text-emerald-600 bg-emerald-50" />
              <StatCard label="Live Absent" value={summary.absent} icon={<XCircle/>} color="text-rose-600 bg-rose-50" />
              <StatCard label="Available Beds" value={summary.beds} icon={<BedDouble/>} color="text-indigo-600 bg-indigo-50" />
              <StatCard label="Pending Passes" value={summary.pending} icon={<Clock/>} color="text-amber-600 bg-amber-50" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-center mb-8"><h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Gate History</h3><button onClick={() => setActiveTab('gatepass')} className="text-[10px] font-black text-indigo-600 uppercase">View All</button></div>
                  <div className="space-y-4">
                    {passes.slice(0, 5).map(p => (
                      <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-[10px] font-black border border-slate-100">GP</div>
                          <div><p className="text-xs font-black text-slate-800">{p.users?.name || 'Unknown'}</p><p className="text-[9px] font-bold text-slate-400 uppercase">{p.destination}</p></div>
                        </div>
                        <span className={`text-[8px] font-black px-2.5 py-1 rounded-lg uppercase ${p.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>{p.status}</span>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="bg-[#0F172A] p-8 rounded-[3rem] text-white shadow-xl flex flex-col justify-between">
                  <div><h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Staff & Logistics</h3>
                    <div className="space-y-6">
                      <SnapshotRow label="Total Students" value={summary.students} />
                      <SnapshotRow label="Total Staff/Guard" value={summary.staffWarden} />
                      <SnapshotRow label="Passes Today" value={summary.todaysPasses} />
                    </div>
                  </div>
                  <button onClick={() => exportData('attendance', 'pdf')} className="mt-8 w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Daily Attendance Report</button>
               </div>
            </div>
          </div>
        )}

        {/* Gatepass Approvals (Same logic, zero skip) */}
        {activeTab === 'gatepass' && (
          <div className="space-y-4 no-print">
            {passes.filter(p => p.status === 'pending').map(pass => (
              <div key={pass.id} className="p-8 bg-white border border-slate-100 rounded-[3rem] flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center font-black text-slate-300 overflow-hidden border border-slate-100">
                    {pass.users?.avatar_url ? <img src={pass.users.avatar_url} className="w-full h-full object-cover" /> : 'GP'}
                  </div>
                  <div><h4 className="text-lg font-black text-slate-800 leading-tight uppercase">{pass.users?.name}</h4><p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-1">{pass.destination} • {pass.reason}</p></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleStatusUpdate(pass.id, 'approved')} className="px-10 py-4 bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-emerald-100 flex items-center gap-2"><Check size={16}/> Approve</button>
                  <button onClick={() => handleStatusUpdate(pass.id, 'rejected')} className="px-10 py-4 bg-rose-50 text-rose-500 rounded-2xl text-[10px] font-black uppercase flex items-center gap-2"><CloseIcon size={16}/> Reject</button>
                </div>
              </div>
            ))}
            {passes.filter(p => p.status === 'pending').length === 0 && <div className="py-20 text-center border-2 border-dashed border-slate-200 rounded-[3rem] text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Zero Pending Requests</div>}
          </div>
        )}

        {/* User Directory */}
        {activeTab === 'staff' && (
          <div className="space-y-6 no-print">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
               <div className="relative flex-1 max-w-md"><Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input type="text" placeholder="Search students..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-14 pr-6 py-4 bg-white rounded-2xl border border-slate-100 text-xs font-bold outline-none" /></div>
               <button onClick={() => {setModalType('staff'); setFormData({id:null, name:'', email:'', role:'student', password:'', gender:'male', phone:'', room_no:'', parent_email:''}); setShowModal(true)}} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><Plus size={16}/> Register New</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {usersList.filter(u => u.name?.toLowerCase().includes(searchQuery.toLowerCase())).map(u => (
                 <div key={u.id} className="p-6 bg-white border border-slate-100 rounded-[2.5rem] group hover:border-indigo-200 transition-all">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center font-black text-slate-300">{u.avatar_url ? <img src={u.avatar_url} className="w-full h-full object-cover" /> : u.name?.[0]}</div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => {setModalType('staff'); setFormData(u); setShowModal(true)}} className="p-2 text-slate-400 hover:text-indigo-600"><Edit3 size={14}/></button>
                          <button onClick={() => deleteRecord('users', u.id)} className="p-2 text-slate-400 hover:text-rose-500"><Trash2 size={14}/></button>
                        </div>
                    </div>
                    <h4 className="font-black text-slate-800 text-sm">{u.name}</h4><p className="text-[10px] font-bold text-slate-400 mb-4">{u.email}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50"><span className="text-[8px] font-black px-2 py-1 bg-indigo-50 text-indigo-500 rounded-md uppercase">{u.role}</span><span className="text-[9px] font-black text-slate-800 flex items-center gap-1"><Home size={10}/> {u.room_no || 'NA'}</span></div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* Room Inventory */}
        {activeTab === 'rooms' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 no-print">
            <div onClick={() => {setModalType('room'); setFormData({id:null, room_no:'', capacity:'', filled:0}); setShowModal(true)}} className="p-10 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 text-slate-300 group transition-all">
              <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all"><Plus size={24}/></div><span className="text-[10px] font-black uppercase mt-4 tracking-widest">Setup Unit</span>
            </div>
            {rooms.map(r => (
              <div key={r.id} className="p-8 bg-white border border-slate-100 rounded-[3rem] shadow-sm">
                <div className="flex justify-between items-center mb-6"><h4 className="text-2xl font-black text-slate-800 tracking-tighter">Room {r.room_no}</h4><button onClick={() => {setModalType('room'); setFormData(r); setShowModal(true)}} className="text-slate-300 hover:text-indigo-600"><MoreVertical size={18}/></button></div>
                <div className="space-y-4"><div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all duration-1000 ${r.filled >= r.capacity ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{width: `${(r.filled/r.capacity)*100}%`}}></div></div><div className="flex justify-between"><p className="text-[10px] font-black text-slate-400 uppercase">Occupancy</p><p className="text-xs font-black text-slate-800">{r.filled} / {r.capacity}</p></div></div>
              </div>
            ))}
          </div>
        )}

        {/* Reports Area */}
        {activeTab === 'reports' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 no-print">
              <ReportActionCard title="Attendance Report" desc="Daily presence log." onCSV={() => exportData('attendance', 'csv')} onPDF={() => exportData('attendance', 'pdf')} icon={<BarChart3 className="text-indigo-600"/>} />
              <ReportActionCard title="Room Audit" desc="Live occupancy report." onCSV={() => exportData('rooms', 'csv')} onPDF={() => exportData('rooms', 'pdf')} icon={<Home className="text-amber-600"/>} />
              <ReportActionCard title="Gate History" desc="Security movements data." onCSV={() => exportData('passes', 'csv')} onPDF={() => exportData('passes', 'pdf')} icon={<Shield className="text-emerald-600"/>} />
            </div>
            {/* Hidden Template for Printing */}
            <div className="hidden print-only p-8 bg-white min-h-screen">
               <div className="flex justify-between items-center border-b-4 border-slate-900 pb-6 mb-8"><div><h1 className="text-3xl font-black uppercase">HostelFlow Report</h1><p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Status: Official | Date: {new Date().toLocaleString()}</p></div></div>
               {printTarget === 'attendance' && <table className="printable-table"><thead><tr><th>ID</th><th>Status</th><th>Date</th></tr></thead><tbody>{attendance.map(a => (<tr key={a.id}><td>{a.student_id}</td><td>{a.status}</td><td>{a.date}</td></tr>))}</tbody></table>}
               {printTarget === 'rooms' && <table className="printable-table"><thead><tr><th>Room No</th><th>Capacity</th><th>Filled</th></tr></thead><tbody>{rooms.map(r => (<tr key={r.id}><td>{r.room_no}</td><td>{r.capacity}</td><td>{r.filled}</td></tr>))}</tbody></table>}
            </div>
          </div>
        )}
      </main>

      {/* Advanced Modal - ROOM DROPDOWN INTEGRATED */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-[3.5rem] p-10 lg:p-14 shadow-2xl relative">
            <button onClick={() => setShowModal(false)} className="absolute top-10 right-10 p-3 bg-slate-50 text-slate-400 hover:text-rose-500 rounded-2xl transition-all"><X size={20}/></button>

            <h3 className="text-3xl font-black text-slate-800 tracking-tighter mb-10 uppercase">System Registry</h3>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              {modalType === 'staff' ? (
                <>
                  <div className="flex justify-center mb-8">
                    <label className="relative cursor-pointer group">
                      <div className="w-24 h-24 rounded-[2rem] bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">{imagePreview || formData.avatar_url ? <img src={imagePreview || formData.avatar_url} className="w-full h-full object-cover" /> : <Camera className="text-slate-300"/>}</div>
                      <input type="file" className="hidden" onChange={(e) => { const f = e.target.files[0]; if(f){setImageFile(f); setImagePreview(URL.createObjectURL(f));}}} />
                    </label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputGroup label="Full Name" value={formData.name} onChange={v => setFormData({...formData, name:v})} required />
                    <InputGroup label="Email Address" type="email" value={formData.email} onChange={v => setFormData({...formData, email:v})} required />
                    
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">System Role</label>
                      <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold border-none outline-none text-xs">
                        <option value="student">Student</option>
                        <option value="warden">Warden</option>
                        <option value="guard">Security</option>
                      </select>
                    </div>

                    {/* ROOM DROPDOWN INTEGRATION */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Allocate Room</label>
                      <select value={formData.room_no} onChange={e => setFormData({...formData, room_no: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold border-none outline-none text-xs">
                        <option value="">No Room / NA</option>
                        {rooms.map(r => <option key={r.id} value={r.room_no}>Room {r.room_no} (Avail: {r.capacity - r.filled})</option>)}
                      </select>
                    </div>

                    <InputGroup label="Phone Number" value={formData.phone} onChange={v => setFormData({...formData, phone:v})} />
                    <InputGroup label="Parent Email" type="email" value={formData.parent_email} onChange={v => setFormData({...formData, parent_email:v})} />
                  </div>
                  {!formData.id && <InputGroup label="Set Password" type="password" value={formData.password} onChange={v => setFormData({...formData, password:v})} required />}
                </>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2"><InputGroup label="Room Identity" value={formData.room_no} onChange={v => setFormData({...formData, room_no:v})} required /></div>
                  <InputGroup label="Total Capacity" type="number" value={formData.capacity} onChange={v => setFormData({...formData, capacity:v})} required />
                  <InputGroup label="Currently Filled" type="number" value={formData.filled} onChange={v => setFormData({...formData, filled:v})} />
                </div>
              )}
              
              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-5 bg-slate-50 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-[10px]">Cancel</button>
                <button disabled={loading} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-indigo-100">{loading ? <Loader2 className="animate-spin mx-auto"/> : 'Save Registry'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// UI Reusable Components
const SidebarBtn = ({ active, label, icon, onClick, badge }) => (
  <button onClick={onClick} className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 ${active ? 'bg-indigo-600 text-white shadow-xl translate-x-2' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">{icon} {label}</div>
    {badge > 0 && <span className="bg-rose-500 text-white text-[9px] px-2 py-0.5 rounded-lg animate-pulse">{badge}</span>}
  </button>
);

const StatCard = ({ label, value, icon, color }) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex items-center gap-4 shadow-sm">
    <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
    <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p><h4 className="text-xl font-black text-slate-800 tracking-tighter">{value}</h4></div>
  </div>
);

const SnapshotRow = ({ label, value }) => (
  <div className="flex justify-between items-center border-b border-white/5 pb-4"><p className="text-[10px] font-bold text-slate-500 uppercase">{label}</p><p className="text-xl font-black">{value}</p></div>
);

const ReportActionCard = ({ title, desc, onCSV, onPDF, icon }) => (
  <div className="p-8 bg-white border border-slate-100 rounded-[3rem] text-center shadow-sm hover:border-indigo-200 transition-all group">
    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">{icon}</div>
    <h4 className="font-black text-xs uppercase mb-1">{title}</h4><p className="text-[10px] text-slate-400 mb-6 uppercase px-2">{desc}</p>
    <div className="flex gap-2">
      <button onClick={onCSV} className="flex-1 py-3 bg-slate-50 text-slate-500 rounded-xl text-[9px] font-black uppercase border border-slate-100 hover:bg-slate-100">CSV</button>
      <button onClick={onPDF} className="flex-1 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"><Printer size={12}/> Print PDF</button>
    </div>
  </div>
);

const InputGroup = ({ label, type="text", value, onChange, required=false }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required} className="w-full bg-slate-50 p-4 rounded-2xl font-bold text-xs border-none outline-none focus:ring-2 focus:ring-indigo-500/20" />
  </div>
);

export default Admin;