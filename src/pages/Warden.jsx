
// import React, { useState, useEffect, useCallback } from 'react';
// import { supabase } from '../lib/supabaseClient';
// import jsPDF from 'jspdf';
// import QRCode from 'qrcode';
// import { 
//   UserPlus, Send, Loader2, Search, Trash2, Edit3, 
//   CheckCircle2, X, LogOut, UserCheck, FileText, Camera, UploadCloud, 
//   Mail, Phone, MapPin, User, Download, Clock 
// } from 'lucide-react';

// const WardenDashboard = () => {
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState('requests'); 
//   const [searchTerm, setSearchTerm] = useState('');
//   const [allStudents, setAllStudents] = useState([]);
//   const [studentPasses, setStudentPasses] = useState([]);
//   const [showSelfPassForm, setShowSelfPassForm] = useState(false);
//   const [currentWarden, setCurrentWarden] = useState(null);
  
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [registeredCreds, setRegisteredCreds] = useState(null);
//   const [editingStudent, setEditingStudent] = useState(null);
//   const [photoFile, setPhotoFile] = useState(null);
  
//   const [studentForm, setStudentForm] = useState({ 
//     name: '', email: '', mobile_no: '', room_no: '', 
//     course: '', department: '', class_name: '', gender: '', 
//     hostel_fees: '', blood_group: '', address: '',
//     parent_name: '', parent_phone: '', parent_email: '', photo_url: ''
//   });

//   const [selfPassForm, setSelfPassForm] = useState({
//     reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: ''
//   });

//   const courseConfig = {
//     Degree: { depts: ['COMP', 'CIVIL', 'MECH', 'EXTC'], classes: ['FE', 'SE', 'TE', 'BE'] },
//     Diploma: { depts: ['COMP', 'CIVIL', 'MECH', 'IT', 'AIML'], classes: ['FY', 'SY', 'TY'] }
//   };

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const { data: { user } } = await supabase.auth.getUser();
//       setCurrentWarden(user);

//       const { data: students, error: stdError } = await supabase
//         .from('users')
//         .select('*')
//         .eq('role', 'student')
//         .order('name');
      
//       const { data: passes, error: passError } = await supabase
//         .from('gate_passes')
//         .select(`*, users!gate_passes_user_id_fkey(*)`)
//         .order('created_at', { ascending: false });

//       if (stdError) throw stdError;
//       if (passError) throw passError;

//       setAllStudents(students || []);
//       setStudentPasses(passes || []);
//     } catch (err) { 
//       console.error("Fetch Error:", err.message); 
//     } finally { 
//       setLoading(false); 
//     }
//   }, []);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   // Enhanced PDF Generation with QR Code
//   const downloadPDF = async (pass) => {
//     const doc = new jsPDF();
    
//     // Header Style
//     doc.setFillColor(30, 41, 59);
//     doc.rect(0, 0, 210, 40, 'F');
//     doc.setTextColor(255, 255, 255);
//     doc.setFontSize(22);
//     doc.setFont("helvetica", "bold");
//     doc.text("OFFICIAL WARDEN GATE PASS", 105, 25, { align: "center" });

//     // QR Code
//     try {
//       const qrDataURL = await QRCode.toDataURL(pass.gpid);
//       doc.addImage(qrDataURL, 'PNG', 150, 45, 40, 40);
//     } catch (e) { console.error("QR Error", e); }

//     // Pass Details
//     doc.setTextColor(0, 0, 0);
//     doc.setFontSize(12);
//     doc.text(`PASS ID: ${pass.gpid}`, 20, 55);
//     doc.text(`Name: ${pass.users?.name || 'Authorized Warden'}`, 20, 65);
    
//     doc.setDrawColor(200, 200, 200);
//     doc.line(20, 75, 130, 75);

//     doc.setFontSize(10);
//     doc.text(`Destination: ${pass.destination}`, 20, 85);
//     doc.text(`Reason: ${pass.reason}`, 20, 95);
//     doc.text(`Departure: ${pass.out_date} at ${pass.out_time}`, 20, 105);
//     doc.text(`Expected Return: ${pass.in_date} at ${pass.in_time}`, 20, 115);

//     // Footer
//     doc.setFillColor(248, 250, 252);
//     doc.rect(20, 130, 170, 20, 'F');
//     doc.setFont("helvetica", "italic");
//     doc.setTextColor(16, 185, 129);
//     doc.text("VERIFIED & AUTHORIZED BY HOSTEL ADMINISTRATION", 105, 142, { align: "center" });

//     doc.save(`GatePass_${pass.gpid}.pdf`);
//   };

//   const handleSelfPassSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const gpid = `WDN-${Math.floor(1000 + Math.random() * 9000)}`;
//       const { error } = await supabase.from('gate_passes').insert([{
//         user_id: currentWarden.id,
//         gpid: gpid,
//         ...selfPassForm,
//         status: 'pending' 
//       }]);
//       if (error) throw error;
//       alert("Self Gatepass sent to ADMIN for approval!");
//       setShowSelfPassForm(false);
//       setSelfPassForm({ reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: '' });
//       fetchData();
//     } catch (err) { alert(err.message); } 
//     finally { setLoading(false); }
//   };

//   const handleAction = async (passId, newStatus) => {
//     setLoading(true);
//     try {
//       const { error } = await supabase.from('gate_passes').update({ status: newStatus }).eq('id', passId);
//       if (error) throw error;
//       alert(`Pass ${newStatus} successfully!`);
//       fetchData();
//     } catch (err) { alert(err.message); } 
//     finally { setLoading(false); }
//   };

//   const uploadPhoto = async (userId) => {
//     if (!photoFile) return studentForm.photo_url;
//     try {
//       const fileExt = photoFile.name.split('.').pop();
//       const fileName = `${userId}-${Date.now()}.${fileExt}`;
//       const filePath = `photos/${fileName}`;
//       await supabase.storage.from('student-photos').upload(filePath, photoFile);
//       const { data } = supabase.storage.from('student-photos').getPublicUrl(filePath);
//       return data.publicUrl;
//     } catch (error) { return studentForm.photo_url; }
//   };

//   const handleRegisterOrUpdate = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const defaultPassword = 'Student@123';
//     try {
//       let userId = editingStudent?.id;
//       let finalPhotoUrl = studentForm.photo_url;

//       if (!editingStudent) {
//         const { data: authData, error: authError } = await supabase.auth.signUp({
//           email: studentForm.email,
//           password: defaultPassword,
//           options: { data: { name: studentForm.name, role: 'student' } }
//         });
//         if (authError) throw authError;
//         userId = authData.user.id;
//         setRegisteredCreds({ name: studentForm.name, email: studentForm.email, password: defaultPassword });
//       }

//       if (photoFile) finalPhotoUrl = await uploadPhoto(userId);

//       const { error: upsertError } = await supabase.from('users').upsert({ 
//         ...studentForm, id: userId, photo_url: finalPhotoUrl, role: 'student' 
//       });

//       if (upsertError) throw upsertError;
//       if (!editingStudent) setShowSuccessModal(true);
//       else alert("Student Profile Updated!");
      
//       resetForm();
//       fetchData();
//     } catch (err) { alert(err.message); } 
//     finally { setLoading(false); }
//   };

//   const startEdit = (student) => {
//     setEditingStudent(student);
//     setStudentForm(student);
//     setActiveTab('registration');
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const resetForm = () => {
//     setEditingStudent(null);
//     setPhotoFile(null);
//     setStudentForm({ 
//       name: '', email: '', mobile_no: '', room_no: '', course: '', department: '', 
//       class_name: '', gender: '', hostel_fees: '', blood_group: '', address: '',
//       parent_name: '', parent_phone: '', parent_email: '', photo_url: '' 
//     });
//   };

//   const handleLogout = async () => {
//     if (window.confirm("Nakkich Logout karayche?")) { 
//       await supabase.auth.signOut(); 
//       window.location.href = '/'; 
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pb-10 text-left">
//       {/* Success Modal */}
//       {showSuccessModal && registeredCreds && (
//         <div className="fixed inset-0 bg-slate-900/90 z-[200] flex items-center justify-center p-4 backdrop-blur-md">
//           <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl text-center border-4 border-emerald-500">
//             <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
//               <CheckCircle2 size={40} />
//             </div>
//             <h2 className="text-2xl font-black uppercase italic mb-2">Registration Success!</h2>
//             <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 mb-6 text-left space-y-4">
//               <div>
//                 <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Login ID</p>
//                 <p className="font-mono font-bold text-blue-600 text-sm">{registeredCreds.email}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Password</p>
//                 <p className="font-mono font-bold text-rose-600 text-sm">{registeredCreds.password}</p>
//               </div>
//             </div>
//             <button onClick={() => { setShowSuccessModal(false); setActiveTab('management'); }} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs">Done & Continue</button>
//           </div>
//         </div>
//       )}

//       {/* Header */}
//       <header className="relative bg-[#1E293B] text-white pt-10 pb-20 px-4 text-center">
//         <button onClick={handleLogout} className="absolute top-4 right-4 flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
//           Logout <LogOut size={14} />
//         </button>
//         <div className="mb-2 opacity-80 text-[10px] font-black uppercase tracking-[0.2em]">
//             Welcome, {currentWarden?.user_metadata?.name || 'Official Warden'}
//         </div>
//         <h1 className="text-4xl font-serif italic mb-8">Warden Console</h1>
        
//         <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
//           <StatCard label="Total Students" value={allStudents.length} border="border-blue-400" color="text-blue-500" />
//           <StatCard label="Pending Passes" value={studentPasses.filter(p => p.status === 'pending' && p.user_id !== currentWarden?.id).length} border="border-amber-400" color="text-amber-500" />
//           <button onClick={() => setShowSelfPassForm(true)} className="bg-blue-600 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase shadow-lg text-white transition-all active:scale-95">
//             <Send size={18} className="mb-1" /> Self Gatepass
//           </button>
//           <div className="bg-white/10 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase border border-white/20">
//             <UserCheck size={18} className="mb-1 text-emerald-400" /> Warden Active
//           </div>
//         </div>
//       </header>

//       {/* Self Pass Modal */}
//       {showSelfPassForm && (
//         <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-lg shadow-2xl relative">
//             <button onClick={() => setShowSelfPassForm(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full text-slate-400"><X/></button>
//             <h2 className="text-xl font-black uppercase italic mb-6">Apply Self Gatepass</h2>
//             <form onSubmit={handleSelfPassSubmit} className="grid grid-cols-2 gap-4">
//               <div className="col-span-2"><Input label="Destination" value={selfPassForm.destination} onChange={v => setSelfPassForm({...selfPassForm, destination: v})} /></div>
//               <div className="col-span-2"><Input label="Reason" value={selfPassForm.reason} onChange={v => setSelfPassForm({...selfPassForm, reason: v})} /></div>
//               <Input label="Out Date" type="date" value={selfPassForm.out_date} onChange={v => setSelfPassForm({...selfPassForm, out_date: v})} />
//               <Input label="Out Time" type="time" value={selfPassForm.out_time} onChange={v => setSelfPassForm({...selfPassForm, out_time: v})} />
//               <Input label="In Date" type="date" value={selfPassForm.in_date} onChange={v => setSelfPassForm({...selfPassForm, in_date: v})} />
//               <Input label="In Time" type="time" value={selfPassForm.in_time} onChange={v => setSelfPassForm({...selfPassForm, in_time: v})} />
//               <button disabled={loading} className="col-span-2 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs mt-2 flex justify-center">
//                 {loading ? <Loader2 className="animate-spin"/> : 'Send to Admin for Approval'}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Navigation */}
//       <nav className="max-w-2xl mx-auto -mt-6 bg-white rounded-t-2xl shadow-sm border-b flex justify-around p-2 relative z-10">
//         {['requests', 'registration', 'management'].map((tab) => (
//           <button key={tab} onClick={() => { setActiveTab(tab); if(tab !== 'registration') resetForm(); }} 
//             className={`px-6 py-2 text-xs font-black capitalize transition-all ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>
//             {tab === 'registration' && editingStudent ? 'Update Profile' : tab}
//           </button>
//         ))}
//       </nav>

//       {/* Main Content */}
//       <main className="max-w-4xl mx-auto p-4 md:p-8">
//         {activeTab === 'requests' && (
//           <div className="space-y-10">
//             {/* Warden's Own Passes */}
//             <section>
//               <h2 className="text-lg font-black uppercase italic mb-4 text-blue-600 flex items-center gap-2">
//                 <Clock size={18}/> My Self Pass Status
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {studentPasses.filter(p => p.user_id === currentWarden?.id).map(pass => (
//                   <div key={pass.id} className={`p-5 rounded-3xl border-2 shadow-sm ${pass.status === 'approved' ? 'border-emerald-500 bg-emerald-50' : 'border-amber-400 bg-amber-50'}`}>
//                     <div className="flex justify-between items-center mb-3">
//                       <span className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase ${pass.status === 'approved' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-white'}`}>
//                         {pass.status}
//                       </span>
//                       <p className="font-mono text-[10px] font-black">{pass.gpid}</p>
//                     </div>
//                     <h3 className="font-bold text-slate-800 text-sm">{pass.destination}</h3>
//                     <p className="text-[10px] text-slate-500 mb-4 italic">To: {pass.out_date} | Return: {pass.in_date}</p>
//                     {pass.status === 'approved' && (
//                       <button onClick={() => downloadPDF(pass)} className="w-full bg-emerald-600 text-white py-2 rounded-xl text-[10px] font-black uppercase flex items-center justify-center gap-2">
//                         <Download size={14}/> Download Pass
//                       </button>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </section>
            
//             <hr className="border-slate-200" />

//             {/* Students Pending Requests */}
//             <section>
//               <h2 className="text-xl font-black uppercase italic mb-6 text-slate-800">Student Pending Approvals</h2>
//               {studentPasses.filter(p => p.status === 'pending' && p.user_id !== currentWarden?.id).length === 0 ? (
//                 <div className="text-center py-10 text-slate-400 font-bold uppercase text-xs border-2 border-dashed rounded-[2rem]">No Pending Requests</div>
//               ) : (
//                 studentPasses.filter(p => p.status === 'pending' && p.user_id !== currentWarden?.id).map(pass => (
//                   <div key={pass.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-6 mb-4">
//                     <div className="flex justify-between items-start mb-4">
//                       <div className="flex gap-4 items-center">
//                         <img src={pass.users?.photo_url || `https://ui-avatars.com/api/?name=${pass.users?.name}&background=random`} className="w-12 h-12 rounded-full object-cover border" alt="User"/>
//                         <div>
//                           <h3 className="text-lg font-black uppercase text-slate-800">{pass.users?.name}</h3>
//                           <p className="text-[11px] font-bold text-slate-400 uppercase">Room {pass.users?.room_no} • {pass.users?.course}</p>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl mb-4">
//                       <p className="text-xs font-bold text-slate-700"><span className="text-[8px] block text-slate-400 uppercase">To</span>{pass.destination}</p>
//                       <p className="text-xs font-bold text-slate-700"><span className="text-[8px] block text-slate-400 uppercase">Reason</span>{pass.reason}</p>
//                     </div>
//                     <div className="flex gap-3">
//                       <button onClick={() => handleAction(pass.id, 'approved')} className="flex-1 bg-emerald-500 text-white py-3 rounded-xl font-black uppercase text-[10px] flex items-center justify-center gap-2"><CheckCircle2 size={16}/> Approve</button>
//                       <button onClick={() => handleAction(pass.id, 'rejected')} className="flex-1 bg-rose-50 text-rose-600 py-3 rounded-xl font-black uppercase text-[10px] border border-rose-100 flex items-center justify-center gap-2"><X size={16}/> Reject</button>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </section>
//           </div>
//         )}

//         {/* Enrollment */}
//         {activeTab === 'registration' && (
//           <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
//             <h2 className="text-xl font-black mb-8 text-center uppercase italic">{editingStudent ? 'Edit Student Profile' : 'Student Enrollment'}</h2>
//             <form onSubmit={handleRegisterOrUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-5">
//               <div className="md:col-span-2 flex flex-col items-center mb-6">
//                 <div className="w-32 h-32 bg-slate-100 rounded-full border-4 border-white shadow-md overflow-hidden relative">
//                   {photoFile ? (
//                     <img src={URL.createObjectURL(photoFile)} className="w-full h-full object-cover" alt="preview" />
//                   ) : studentForm.photo_url ? (
//                     <img src={studentForm.photo_url} className="w-full h-full object-cover" alt="profile" />
//                   ) : (
//                     <img src={`https://ui-avatars.com/api/?name=${studentForm.name || 'S'}&background=random&size=128`} className="w-full h-full object-cover" alt="placeholder" />
//                   )}
//                 </div>
//                 <label className="mt-4 cursor-pointer bg-blue-600 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2">
//                   <UploadCloud size={14}/> {photoFile ? 'Photo Selected' : 'Upload JPG'}
//                   <input type="file" accept=".jpg,.jpeg" className="hidden" onChange={e => setPhotoFile(e.target.files[0])} />
//                 </label>
//               </div>

//               <Input icon={<User size={14}/>} label="Full Name" value={studentForm.name} onChange={v => setStudentForm({...studentForm, name: v.toUpperCase()})} />
//               <Input icon={<Mail size={14}/>} label="Student Email" type="email" value={studentForm.email} onChange={v => setStudentForm({...studentForm, email: v})} />
//               <Input icon={<Phone size={14}/>} label="Mobile No" value={studentForm.mobile_no} onChange={v => setStudentForm({...studentForm, mobile_no: v})} />
//               <Input icon={<MapPin size={14}/>} label="Room No" value={studentForm.room_no} onChange={v => setStudentForm({...studentForm, room_no: v.toUpperCase()})} />
//               <Dropdown label="Course" value={studentForm.course} onChange={v => setStudentForm({...studentForm, course: v, department: '', class_name: ''})} options={['Degree', 'Diploma']} />
//               <Dropdown label="Department" value={studentForm.department} onChange={v => setStudentForm({...studentForm, department: v})} options={studentForm.course ? courseConfig[studentForm.course].depts : []} />
//               <Dropdown label="Class" value={studentForm.class_name} onChange={v => setStudentForm({...studentForm, class_name: v})} options={studentForm.course ? courseConfig[studentForm.course].classes : []} />
//               <Dropdown label="Gender" value={studentForm.gender} onChange={v => setStudentForm({...studentForm, gender: v})} options={['Male', 'Female']} />
//               <Input label="Hostel Fees Paid" type="number" value={studentForm.hostel_fees} onChange={v => setStudentForm({...studentForm, hostel_fees: v})} />
//               <Dropdown label="Blood Group" value={studentForm.blood_group} onChange={v => setStudentForm({...studentForm, blood_group: v})} options={['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']} />
              
//               <div className="md:col-span-2">
//                 <Input label="Full Address" value={studentForm.address} onChange={v => setStudentForm({...studentForm, address: v})} />
//               </div>

//               <div className="md:col-span-2 mt-4"><h3 className="text-[10px] font-black text-slate-400 uppercase border-b pb-2">Parent Details</h3></div>
//               <Input label="Parent Name" value={studentForm.parent_name} onChange={v => setStudentForm({...studentForm, parent_name: v})} />
//               <Input label="Parent Phone" value={studentForm.parent_phone} onChange={v => setStudentForm({...studentForm, parent_phone: v})} />
//               <div className="md:col-span-2"><Input label="Parent Email (Optional)" type="email" value={studentForm.parent_email} onChange={v => setStudentForm({...studentForm, parent_email: v})} /></div>

//               <div className="md:col-span-2 flex gap-3 mt-6">
//                 <button type="submit" disabled={loading} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs">
//                   {loading ? <Loader2 className="animate-spin mx-auto"/> : editingStudent ? 'Save Changes' : 'Register Student'}
//                 </button>
//                 {editingStudent && <button type="button" onClick={resetForm} className="px-8 bg-slate-100 text-slate-500 font-black rounded-2xl uppercase text-[10px]">Cancel</button>}
//               </div>
//             </form>
//           </div>
//         )}

//         {/* Management */}
//         {activeTab === 'management' && (
//           <div className="space-y-4">
//             <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center shadow-sm mb-6">
//               <Search size={18} className="text-slate-400 mr-3" />
//               <input className="w-full outline-none font-bold bg-transparent text-sm" placeholder="Search name or room..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
//             </div>
//             {allStudents.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.room_no.includes(searchTerm)).map(std => {
//               const isOut = studentPasses.some(p => p.user_id === std.id && p.status === 'out');
//               return (
//                 <div key={std.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-5 flex justify-between items-center mb-4">
//                   <div className="flex items-center gap-4">
//                     <img src={std.photo_url || `https://ui-avatars.com/api/?name=${std.name}&background=random`} className="w-12 h-12 rounded-2xl object-cover bg-slate-100" alt="student"/>
//                     <div>
//                       <p className="font-black uppercase text-slate-800 text-sm">{std.name} {isOut && <span className="ml-2 text-[8px] text-rose-600 animate-pulse">OUT</span>}</p>
//                       <p className="text-[10px] font-bold text-slate-400 uppercase">Room {std.room_no} • {std.course}</p>
//                     </div>
//                   </div>
//                   <div className="flex gap-2">
//                     <button onClick={() => startEdit(std)} className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Edit3 size={18}/></button>
//                     <button onClick={async () => { 
//                       if(window.confirm("Nakkich delete karaycha?")) { 
//                         await supabase.from('users').delete().eq('id', std.id); 
//                         fetchData(); 
//                       } 
//                     }} className="p-3 bg-rose-50 text-rose-600 rounded-2xl"><Trash2 size={18}/></button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// // Sub-components
// const StatCard = ({ label, value, border, color }) => (
//   <div className={`bg-white rounded-xl p-3 border-t-4 ${border} text-center shadow-sm`}>
//     <p className="text-[9px] font-black text-slate-400 uppercase">{label}</p>
//     <p className={`text-2xl font-black ${color}`}>{value}</p>
//   </div>
// );

// const Input = ({ label, type="text", value, onChange, icon }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-[9px] font-black text-slate-500 uppercase px-1 flex items-center gap-1">
//       {icon} {label}
//     </label>
//     <input 
//       required={label !== "Parent Email (Optional)"}
//       type={type} 
//       value={value} 
//       onChange={e => onChange(e.target.value)} 
//       className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-blue-500 transition-all shadow-sm" 
//     />
//   </div>
// );

// const Dropdown = ({ label, value, onChange, options }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-[9px] font-black text-slate-500 uppercase px-1">{label}</label>
//     <select 
//       required 
//       value={value} 
//       onChange={e => onChange(e.target.value)} 
//       className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold outline-none shadow-sm"
//     >
//       <option value="">Select {label}</option>
//       {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
//     </select>
//   </div>
// );

// export default WardenDashboard;




import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { 
  UserPlus, Send, Loader2, Search, Trash2, Edit3, 
  CheckCircle2, X, LogOut, UserCheck, FileText, Camera, UploadCloud, 
  Mail, Phone, MapPin, User, Download, Clock 
} from 'lucide-react';

const WardenDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('requests'); 
  const [searchTerm, setSearchTerm] = useState('');
  const [allStudents, setAllStudents] = useState([]);
  const [studentPasses, setStudentPasses] = useState([]);
  const [showSelfPassForm, setShowSelfPassForm] = useState(false);
  const [currentWarden, setCurrentWarden] = useState(null);
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredCreds, setRegisteredCreds] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  
  const [studentForm, setStudentForm] = useState({ 
    name: '', email: '', mobile_no: '', room_no: '', 
    course: '', department: '', class_name: '', gender: '', 
    hostel_fees: '', blood_group: '', address: '',
    parent_name: '', parent_phone: '', parent_email: '', photo_url: ''
  });

  const [selfPassForm, setSelfPassForm] = useState({
    reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: ''
  });

  const courseConfig = {
    Degree: { depts: ['COMP', 'CIVIL', 'MECH', 'EXTC'], classes: ['FE', 'SE', 'TE', 'BE'] },
    Diploma: { depts: ['COMP', 'CIVIL', 'MECH', 'IT', 'AIML'], classes: ['FY', 'SY', 'TY'] }
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentWarden(user);

      // Fetch All Students
      const { data: students, error: stdError } = await supabase
        .from('users')
        .select('*')
        .eq('role', 'student')
        .order('name');
      
      // Fetch All Passes (Students + Warden's own)
      const { data: passes, error: passError } = await supabase
        .from('gate_passes')
        .select(`*, users!gate_passes_user_id_fkey(*)`)
        .order('created_at', { ascending: false });

      if (stdError) throw stdError;
      if (passError) throw passError;

      setAllStudents(students || []);
      setStudentPasses(passes || []);
    } catch (err) { 
      console.error("Fetch Error:", err.message); 
    } finally { 
      setLoading(false); 
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Handle Photo Change with Preview
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const downloadPDF = async (pass) => {
    const doc = new jsPDF();
    doc.setFillColor(30, 41, 59);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("OFFICIAL WARDEN GATE PASS", 105, 25, { align: "center" });

    try {
      const qrDataURL = await QRCode.toDataURL(pass.gpid);
      doc.addImage(qrDataURL, 'PNG', 150, 45, 40, 40);
    } catch (e) { console.error("QR Error", e); }

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`PASS ID: ${pass.gpid}`, 20, 55);
    doc.text(`Name: ${pass.users?.name || 'Authorized Warden'}`, 20, 65);
    doc.line(20, 75, 130, 75);
    doc.setFontSize(10);
    doc.text(`Destination: ${pass.destination}`, 20, 85);
    doc.text(`Reason: ${pass.reason}`, 20, 95);
    doc.text(`Departure: ${pass.out_date} at ${pass.out_time}`, 20, 105);
    doc.text(`Expected Return: ${pass.in_date} at ${pass.in_time}`, 20, 115);

    doc.setFillColor(248, 250, 252);
    doc.rect(20, 130, 170, 20, 'F');
    doc.setFont("helvetica", "italic");
    doc.setTextColor(16, 185, 129);
    doc.text("VERIFIED & AUTHORIZED BY HOSTEL ADMINISTRATION", 105, 142, { align: "center" });

    doc.save(`GatePass_${pass.gpid}.pdf`);
  };

  const handleSelfPassSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const gpid = `WDN-${Math.floor(1000 + Math.random() * 9000)}`;
      const { error } = await supabase.from('gate_passes').insert([{
        user_id: currentWarden.id,
        gpid: gpid,
        ...selfPassForm,
        status: 'pending' // Admin approve karel
      }]);
      if (error) throw error;
      alert("Self Gatepass sent to ADMIN for approval!");
      setShowSelfPassForm(false);
      setSelfPassForm({ reason: '', destination: '', out_date: '', out_time: '', in_date: '', in_time: '' });
      fetchData();
    } catch (err) { alert(err.message); } 
    finally { setLoading(false); }
  };

  const handleAction = async (passId, newStatus) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('gate_passes').update({ status: newStatus }).eq('id', passId);
      if (error) throw error;
      fetchData();
    } catch (err) { alert(err.message); } 
    finally { setLoading(false); }
  };

  const uploadPhoto = async (userId) => {
    if (!photoFile) return studentForm.photo_url;
    try {
      const fileExt = photoFile.name.split('.').pop();
      const fileName = `${userId}-${Date.now()}.${fileExt}`;
      const filePath = `photos/${fileName}`;
      await supabase.storage.from('student-photos').upload(filePath, photoFile);
      const { data } = supabase.storage.from('student-photos').getPublicUrl(filePath);
      return data.publicUrl;
    } catch (error) { return studentForm.photo_url; }
  };

  const handleRegisterOrUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    const defaultPassword = 'Student@123';
    try {
      let userId = editingStudent?.id;
      let finalPhotoUrl = studentForm.photo_url;

      if (!editingStudent) {
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: studentForm.email,
          password: defaultPassword,
          options: { data: { name: studentForm.name, role: 'student' } }
        });
        if (authError) throw authError;
        userId = authData.user.id;
        setRegisteredCreds({ name: studentForm.name, email: studentForm.email, password: defaultPassword });
      }

      if (photoFile) finalPhotoUrl = await uploadPhoto(userId);

      const { error: upsertError } = await supabase.from('users').upsert({ 
        ...studentForm, id: userId, photo_url: finalPhotoUrl, role: 'student' 
      });

      if (upsertError) throw upsertError;
      if (!editingStudent) setShowSuccessModal(true);
      else alert("Student Profile Updated!");
      
      resetForm();
      fetchData();
    } catch (err) { alert(err.message); } 
    finally { setLoading(false); }
  };

  const startEdit = (student) => {
    setEditingStudent(student);
    setStudentForm(student);
    setPhotoPreview(student.photo_url);
    setActiveTab('registration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingStudent(null);
    setPhotoFile(null);
    setPhotoPreview(null);
    setStudentForm({ 
      name: '', email: '', mobile_no: '', room_no: '', course: '', department: '', 
      class_name: '', gender: '', hostel_fees: '', blood_group: '', address: '',
      parent_name: '', parent_phone: '', parent_email: '', photo_url: '' 
    });
  };

  const handleLogout = async () => {
    if (window.confirm("Logout karayche?")) { 
      await supabase.auth.signOut(); 
      window.location.href = '/'; 
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10 text-left">
      {/* Success Modal */}
      {showSuccessModal && registeredCreds && (
        <div className="fixed inset-0 bg-slate-900/90 z-[200] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl text-center border-4 border-emerald-500 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-2xl font-black uppercase italic mb-2">Registration Success!</h2>
            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 mb-6 text-left space-y-4">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Login ID</p>
                <p className="font-mono font-bold text-blue-600 text-sm">{registeredCreds.email}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Temporary Password</p>
                <p className="font-mono font-bold text-rose-600 text-sm">{registeredCreds.password}</p>
              </div>
            </div>
            <button onClick={() => { setShowSuccessModal(false); setActiveTab('management'); }} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs">Done & Continue</button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="relative bg-[#1E293B] text-white pt-10 pb-20 px-4 text-center">
        <button onClick={handleLogout} className="absolute top-4 right-4 flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
          Logout <LogOut size={14} />
        </button>
        <div className="mb-2 opacity-80 text-[10px] font-black uppercase tracking-[0.2em]">
            Welcome, {currentWarden?.user_metadata?.name || 'Official Warden'}
        </div>
        <h1 className="text-4xl font-serif italic mb-8">Warden Console</h1>
        
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label="Total Students" value={allStudents.length} border="border-blue-400" color="text-blue-500" />
          <StatCard label="Pending Passes" value={studentPasses.filter(p => p.status === 'pending' && p.user_id !== currentWarden?.id).length} border="border-amber-400" color="text-amber-500" />
          <button onClick={() => setShowSelfPassForm(true)} className="bg-blue-600 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase shadow-lg text-white transition-all active:scale-95">
            <Send size={18} className="mb-1" /> Self Gatepass
          </button>
          <div className="bg-white/10 rounded-xl p-3 flex flex-col items-center justify-center font-black text-[10px] uppercase border border-white/20">
            <UserCheck size={18} className="mb-1 text-emerald-400" /> Warden Active
          </div>
        </div>
      </header>

      {/* Self Pass Modal */}
      {showSelfPassForm && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-lg shadow-2xl relative animate-in slide-in-from-bottom-4">
            <button onClick={() => setShowSelfPassForm(false)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full text-slate-400"><X/></button>
            <h2 className="text-xl font-black uppercase italic mb-6">Apply Self Gatepass</h2>
            <form onSubmit={handleSelfPassSubmit} className="grid grid-cols-2 gap-4 text-left">
              <div className="col-span-2"><Input label="Destination" value={selfPassForm.destination} onChange={v => setSelfPassForm({...selfPassForm, destination: v})} /></div>
              <div className="col-span-2"><Input label="Reason" value={selfPassForm.reason} onChange={v => setSelfPassForm({...selfPassForm, reason: v})} /></div>
              <Input label="Out Date" type="date" value={selfPassForm.out_date} onChange={v => setSelfPassForm({...selfPassForm, out_date: v})} />
              <Input label="Out Time" type="time" value={selfPassForm.out_time} onChange={v => setSelfPassForm({...selfPassForm, out_time: v})} />
              <Input label="In Date" type="date" value={selfPassForm.in_date} onChange={v => setSelfPassForm({...selfPassForm, in_date: v})} />
              <Input label="In Time" type="time" value={selfPassForm.in_time} onChange={v => setSelfPassForm({...selfPassForm, in_time: v})} />
              <button disabled={loading} className="col-span-2 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs mt-2 flex justify-center hover:bg-black transition-colors">
                {loading ? <Loader2 className="animate-spin"/> : 'Submit for Admin Approval'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="max-w-2xl mx-auto -mt-6 bg-white rounded-t-2xl shadow-sm border-b flex justify-around p-2 relative z-10">
        {['requests', 'registration', 'management'].map((tab) => (
          <button key={tab} onClick={() => { setActiveTab(tab); if(tab !== 'registration') resetForm(); }} 
            className={`px-6 py-2 text-xs font-black capitalize transition-all ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>
            {tab === 'registration' && editingStudent ? 'Update Profile' : tab}
          </button>
        ))}
      </nav>

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div className="space-y-10">
            <section>
              <h2 className="text-lg font-black uppercase italic mb-4 text-blue-600 flex items-center gap-2">
                <Clock size={18}/> My Self Pass Status
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studentPasses.filter(p => p.user_id === currentWarden?.id).length === 0 ? (
                  <div className="md:col-span-2 text-center py-6 bg-slate-50 rounded-2xl border border-dashed text-slate-400 text-[10px] font-bold uppercase">No self passes found</div>
                ) : (
                  studentPasses.filter(p => p.user_id === currentWarden?.id).map(pass => (
                    <div key={pass.id} className={`p-5 rounded-3xl border-2 shadow-sm ${pass.status === 'approved' ? 'border-emerald-500 bg-emerald-50' : pass.status === 'rejected' ? 'border-rose-400 bg-rose-50' : 'border-amber-400 bg-amber-50'}`}>
                      <div className="flex justify-between items-center mb-3">
                        <span className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase ${pass.status === 'approved' ? 'bg-emerald-500 text-white' : pass.status === 'rejected' ? 'bg-rose-500 text-white' : 'bg-amber-400 text-white'}`}>
                          {pass.status}
                        </span>
                        <p className="font-mono text-[10px] font-black">{pass.gpid}</p>
                      </div>
                      <h3 className="font-bold text-slate-800 text-sm">{pass.destination}</h3>
                      <p className="text-[10px] text-slate-500 mb-4 italic">Out: {pass.out_date} | In: {pass.in_date}</p>
                      {pass.status === 'approved' && (
                        <button onClick={() => downloadPDF(pass)} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl text-[10px] font-black uppercase flex items-center justify-center gap-2 transition-colors">
                          <Download size={14}/> Download Pass
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>
            
            <hr className="border-slate-200" />

            <section>
              <h2 className="text-xl font-black uppercase italic mb-6 text-slate-800">Student Pending Approvals</h2>
              {studentPasses.filter(p => p.status === 'pending' && p.user_id !== currentWarden?.id).length === 0 ? (
                <div className="text-center py-10 text-slate-400 font-bold uppercase text-xs border-2 border-dashed rounded-[2rem]">No Pending Requests</div>
              ) : (
                studentPasses.filter(p => p.status === 'pending' && p.user_id !== currentWarden?.id).map(pass => (
                  <div key={pass.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-6 mb-4 animate-in fade-in duration-500">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-4 items-center">
                        <img src={pass.users?.photo_url || `https://ui-avatars.com/api/?name=${pass.users?.name}&background=random`} className="w-12 h-12 rounded-full object-cover border-2 border-slate-100" alt="User"/>
                        <div>
                          <h3 className="text-lg font-black uppercase text-slate-800">{pass.users?.name}</h3>
                          <p className="text-[11px] font-bold text-slate-400 uppercase">Room {pass.users?.room_no} • {pass.users?.course}</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl mb-4">
                      <p className="text-xs font-bold text-slate-700"><span className="text-[8px] block text-slate-400 uppercase">Destination</span>{pass.destination}</p>
                      <p className="text-xs font-bold text-slate-700"><span className="text-[8px] block text-slate-400 uppercase">Reason</span>{pass.reason}</p>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => handleAction(pass.id, 'approved')} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-black uppercase text-[10px] flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 transition-all"><CheckCircle2 size={16}/> Approve</button>
                      <button onClick={() => handleAction(pass.id, 'rejected')} className="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-600 py-3 rounded-xl font-black uppercase text-[10px] border border-rose-100 flex items-center justify-center gap-2 transition-all"><X size={16}/> Reject</button>
                    </div>
                  </div>
                ))
              )}
            </section>
          </div>
        )}

        {/* Enrollment Tab */}
        {activeTab === 'registration' && (
          <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-xl border border-slate-100 animate-in slide-in-from-bottom-2">
            <h2 className="text-xl font-black mb-8 text-center uppercase italic">{editingStudent ? 'Edit Student Profile' : 'Student Enrollment'}</h2>
            <form onSubmit={handleRegisterOrUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2 flex flex-col items-center mb-6">
                <div className="w-32 h-32 bg-slate-100 rounded-full border-4 border-white shadow-md overflow-hidden relative group">
                  <img src={photoPreview || studentForm.photo_url || `https://ui-avatars.com/api/?name=${studentForm.name || 'S'}&background=random&size=128`} className="w-full h-full object-cover" alt="profile" />
                </div>
                <label className="mt-4 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 transition-colors">
                  <UploadCloud size={14}/> {photoFile ? 'Photo Selected' : 'Upload Student Photo'}
                  <input type="file" accept=".jpg,.jpeg" className="hidden" onChange={handlePhotoChange} />
                </label>
              </div>

              <Input icon={<User size={14}/>} label="Full Name" value={studentForm.name} onChange={v => setStudentForm({...studentForm, name: v.toUpperCase()})} />
              <Input icon={<Mail size={14}/>} label="Student Email" type="email" value={studentForm.email} onChange={v => setStudentForm({...studentForm, email: v})} />
              <Input icon={<Phone size={14}/>} label="Mobile No" value={studentForm.mobile_no} onChange={v => setStudentForm({...studentForm, mobile_no: v})} />
              <Input icon={<MapPin size={14}/>} label="Room No" value={studentForm.room_no} onChange={v => setStudentForm({...studentForm, room_no: v.toUpperCase()})} />
              <Dropdown label="Course" value={studentForm.course} onChange={v => setStudentForm({...studentForm, course: v, department: '', class_name: ''})} options={['Degree', 'Diploma']} />
              <Dropdown label="Department" value={studentForm.department} onChange={v => setStudentForm({...studentForm, department: v})} options={studentForm.course ? courseConfig[studentForm.course].depts : []} />
              <Dropdown label="Class" value={studentForm.class_name} onChange={v => setStudentForm({...studentForm, class_name: v})} options={studentForm.course ? courseConfig[studentForm.course].classes : []} />
              <Dropdown label="Gender" value={studentForm.gender} onChange={v => setStudentForm({...studentForm, gender: v})} options={['Male', 'Female']} />
              <Input label="Hostel Fees Paid" type="number" value={studentForm.hostel_fees} onChange={v => setStudentForm({...studentForm, hostel_fees: v})} />
              <Dropdown label="Blood Group" value={studentForm.blood_group} onChange={v => setStudentForm({...studentForm, blood_group: v})} options={['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']} />
              
              <div className="md:col-span-2">
                <Input label="Full Address" value={studentForm.address} onChange={v => setStudentForm({...studentForm, address: v})} />
              </div>

              <div className="md:col-span-2 mt-4"><h3 className="text-[10px] font-black text-slate-400 uppercase border-b pb-2">Guardian / Parent Details</h3></div>
              <Input label="Parent Name" value={studentForm.parent_name} onChange={v => setStudentForm({...studentForm, parent_name: v})} />
              <Input label="Parent Phone" value={studentForm.parent_phone} onChange={v => setStudentForm({...studentForm, parent_phone: v})} />

              <div className="md:col-span-2 flex gap-3 mt-6">
                <button type="submit" disabled={loading} className="flex-1 bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-black uppercase text-xs transition-colors">
                  {loading ? <Loader2 className="animate-spin mx-auto"/> : editingStudent ? 'Update Profile' : 'Register Student'}
                </button>
                {editingStudent && <button type="button" onClick={resetForm} className="px-8 bg-slate-100 text-slate-500 font-black rounded-2xl uppercase text-[10px] hover:bg-slate-200">Cancel</button>}
              </div>
            </form>
          </div>
        )}

        {/* Management Tab */}
        {activeTab === 'management' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center shadow-sm mb-6">
              <Search size={18} className="text-slate-400 mr-3" />
              <input className="w-full outline-none font-bold bg-transparent text-sm" placeholder="Search student by name or room..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 gap-4">
              {allStudents.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.room_no.includes(searchTerm)).map(std => {
                const isOut = studentPasses.some(p => p.user_id === std.id && p.status === 'out');
                return (
                  <div key={std.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-5 flex justify-between items-center animate-in fade-in duration-300">
                    <div className="flex items-center gap-4">
                      <img src={std.photo_url || `https://ui-avatars.com/api/?name=${std.name}&background=random`} className="w-12 h-12 rounded-2xl object-cover bg-slate-100 shadow-sm" alt="student"/>
                      <div>
                        <p className="font-black uppercase text-slate-800 text-sm flex items-center gap-2">
                          {std.name} 
                          {isOut && <span className="bg-rose-100 text-rose-600 text-[7px] px-2 py-0.5 rounded-full animate-pulse">OUT</span>}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Room {std.room_no} • {std.course} • {std.department}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(std)} className="p-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition-colors"><Edit3 size={18}/></button>
                      <button onClick={async () => { 
                        if(window.confirm(`Delete ${std.name}?`)) { 
                          await supabase.from('users').delete().eq('id', std.id); 
                          fetchData(); 
                        } 
                      }} className="p-3 bg-rose-50 text-rose-600 rounded-2xl hover:bg-rose-100 transition-colors"><Trash2 size={18}/></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Reusable Components
const StatCard = ({ label, value, border, color }) => (
  <div className={`bg-white rounded-xl p-3 border-t-4 ${border} text-center shadow-sm`}>
    <p className="text-[9px] font-black text-slate-400 uppercase">{label}</p>
    <p className={`text-2xl font-black ${color}`}>{value}</p>
  </div>
);

const Input = ({ label, type="text", value, onChange, icon }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] font-black text-slate-500 uppercase px-1 flex items-center gap-1">
      {icon} {label}
    </label>
    <input 
      required={label !== "Parent Email (Optional)"}
      type={type} 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-blue-500 transition-all shadow-sm" 
    />
  </div>
);

const Dropdown = ({ label, value, onChange, options }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] font-black text-slate-500 uppercase px-1">{label}</label>
    <select 
      required 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-blue-500 shadow-sm"
    >
      <option value="">Select {label}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export default WardenDashboard;