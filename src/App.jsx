
// ///zUUUUUUUUUUUUUUUUUIIIIIIIIIIIII
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { useAuth } from './hooks/useAuth';

// // Page Imports
// import Login from './pages/Login';
// import Admin from './pages/Admin';
// import Warden from './pages/Warden';
// import Student from './pages/Student';
// import Guard from './pages/Guard';
// import Staff from './pages/Staff'; 
// import ForgotPassword from './pages/ForgotPassword';
// import UpdatePassword from './pages/UpdatePassword';

// const LoadingScreen = () => (
//   <div className="flex items-center justify-center min-h-screen bg-slate-50">
//     <div className="flex flex-col items-center gap-4">
//       <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
//       <p className="text-[10px] font-black uppercase tracking-[3px] text-slate-400">Syncing Session...</p>
//     </div>
//   </div>
// );

// // --- PROTECTED ROUTE COMPONENT ---
// const ProtectedRoute = ({ children, allowedRoles }) => {
//   const { isAuthenticated, role, loading } = useAuth();

//   if (loading) return <LoadingScreen />;
  
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   if (allowedRoles && !allowedRoles.includes(role)) {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// };

// function App() {
//   const { isAuthenticated, role, loading } = useAuth();

//   if (loading) return <LoadingScreen />;

//   return (
//     /* ✅ React Router v7 Future Flags */
//     <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
//       <Routes>
//         {/* Auth Routes */}
//         <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/update-password" element={<UpdatePassword />} />
        
//         {/* Home Redirector - Based on Role */}
//         <Route path="/" element={
//           <ProtectedRoute>
//             {role === 'admin' && <Navigate to="/admin" replace />}
//             {role === 'warden' && <Navigate to="/warden" replace />}
//             {role === 'student' && <Navigate to="/student" replace />}
//             {role === 'staff' && <Navigate to="/staff" replace />} 
//             {role === 'guard' && <Navigate to="/guard" replace />}
//             {!role && (
//                <div className="h-screen flex items-center justify-center font-bold text-slate-500 uppercase text-[10px] text-center p-4 bg-white">
//                  <div className="max-w-xs space-y-4">
//                    <div className="text-rose-500">⚠️ Profile Not Synced</div>
//                    <p className="leading-relaxed">Contact administrator to assign your role in the system.</p>
//                    <button onClick={() => window.location.reload()} className="bg-slate-100 px-4 py-2 rounded-lg">Retry Sync</button>
//                  </div>
//                </div>
//             )}
//           </ProtectedRoute>
//         } />

//         {/* Dashboard Routes with Role Protection */}
//         <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><Admin /></ProtectedRoute>} />
//         <Route path="/warden" element={<ProtectedRoute allowedRoles={['warden']}><Warden /></ProtectedRoute>} />
//         <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><Student /></ProtectedRoute>} />
//         <Route path="/staff" element={<ProtectedRoute allowedRoles={['staff']}><Staff /></ProtectedRoute>} /> 
//         <Route path="/guard" element={<ProtectedRoute allowedRoles={['guard']}><Guard /></ProtectedRoute>} />
        
//         {/* 404 Redirect */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Page Imports
import Login from './pages/Login';
import Admin from './pages/Admin';
import Warden from './pages/Warden';
import Student from './pages/Student';
import Guard from './pages/Guard';
import Staff from './pages/Staff'; 
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';

// Custom Loading Screen
const LoadingScreen = () => (
  <div className="flex items-center justify-center min-h-screen bg-slate-50">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
      <p className="text-[10px] font-black uppercase tracking-[3px] text-slate-400">Syncing Session...</p>
    </div>
  </div>
);

// --- PROTECTED ROUTE COMPONENT ---
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role, loading, userProfile } = useAuth();

  // 1. Initial Loading check
  if (loading) return <LoadingScreen />;
  
  // 2. Jar User login nasel tar direct login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 3. MASTER FIX: Jar login aahe pan role azun fetch hotoy, 
  // tar error screen dakhvanya ऐवजी Loading screen varach thamba.
  if (isAuthenticated && !role) {
    return <LoadingScreen />;
  }

  // 4. Role match hot nasel tar home redirect
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { isAuthenticated, role, loading } = useAuth();

  // Initial App Mount Loading
  if (loading) return <LoadingScreen />;

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Auth Routes */}
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} 
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        
        {/* Home Redirector - Based on Role */}
        <Route path="/" element={
          <ProtectedRoute>
            {/* Logic to redirect based on role */}
            {role === 'admin' && <Navigate to="/admin" replace />}
            {role === 'warden' && <Navigate to="/warden" replace />}
            {role === 'student' && <Navigate to="/student" replace />}
            {role === 'staff' && <Navigate to="/staff" replace />} 
            {role === 'guard' && <Navigate to="/guard" replace />}
            
            {/* ⚠️ Emergency Check: Jar loading thambli ahe pan role kharach Database madhe nahiye */}
            {!role && !loading && (
               <div className="h-screen flex items-center justify-center font-bold text-slate-500 uppercase text-[10px] text-center p-4 bg-white">
                 <div className="max-w-xs space-y-4">
                   <div className="text-rose-500">⚠️ Profile Not Synced</div>
                   <p className="leading-relaxed text-slate-400">Contact administrator to assign your role in the system.</p>
                   <button 
                     onClick={() => window.location.reload()} 
                     className="bg-slate-100 hover:bg-indigo-600 hover:text-white transition-all px-6 py-2 rounded-lg"
                   >
                     Retry Sync
                   </button>
                 </div>
               </div>
            )}
          </ProtectedRoute>
        } />

        {/* Dashboard Routes with Role Protection */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><Admin /></ProtectedRoute>} />
        <Route path="/warden" element={<ProtectedRoute allowedRoles={['warden']}><Warden /></ProtectedRoute>} />
        <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><Student /></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute allowedRoles={['staff']}><Staff /></ProtectedRoute>} /> 
        <Route path="/guard" element={<ProtectedRoute allowedRoles={['guard']}><Guard /></ProtectedRoute>} />
        
        {/* 404 Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;