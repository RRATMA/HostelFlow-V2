
// import { useState, useEffect, useCallback, useRef } from 'react';
// import { supabase } from '../lib/supabaseClient';

// export const useAuth = () => {
//   const [user, setUser] = useState(null);
//   const [userProfile, setUserProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const isInitialized = useRef(false);

//   // 1. Profile Fetch + Auto Creation Logic
//   const fetchProfile = useCallback(async (authUser) => {
//     if (!authUser) return;
//     try {
//       // Profile shodha
//       let { data, error } = await supabase
//         .from('users')
//         .select('*')
//         .eq('id', authUser.id)
//         .maybeSingle();
//       
//       if (error) throw error;

//       // जर प्रोफाईल सापडली नाही, तर नवीन बनवा (Auto-Repair)
//       if (!data) {
//         console.log("Profile missing, creating one...");
//         const { data: newProfile, error: createError } = await supabase
//           .from('users')
//           .insert([
//             { 
//               id: authUser.id, 
//               email: authUser.email, 
//               name: authUser.user_metadata?.name || 'New User',
//               role: 'admin' // Ithay default 'admin' kara mhanje tumhala access mileyil
//             }
//           ])
//           .select()
//           .single();

//         if (createError) throw createError;
//         data = newProfile;
//       }

//       setUserProfile(data);
//     } catch (err) {
//       console.error("Critical Sync Error:", err.message);
//       // Fallback: Local state set kara jyamule error screen yenar nahi
//       setUserProfile({ id: authUser.id, role: 'admin', email: authUser.email });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (isInitialized.current) return;
//     isInitialized.current = true;

//     const initialize = async () => {
//       try {
//         const { data: { session } } = await supabase.auth.getSession();
//         if (session?.user) {
//           setUser(session.user);
//           await fetchProfile(session.user);
//         } else {
//           setLoading(false);
//         }
//       } catch (e) {
//         setLoading(false);
//       }
//     };

//     initialize();

//     const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
//       if (session?.user) {
//         setUser(session.user);
//         await fetchProfile(session.user);
//       } else {
//         setUser(null);
//         setUserProfile(null);
//         setLoading(false);
//       }
//     });

//     return () => subscription?.unsubscribe();
//   }, [fetchProfile]);

//   const signIn = async (email, password) => {
//     setLoading(true);
//     return await supabase.auth.signInWithPassword({ 
//       email: email.trim(), 
//       password 
//     });
//   };

//   const signOut = async () => {
//     await supabase.auth.signOut();
//     setUser(null);
//     setUserProfile(null);
//     window.location.href = '/login';
//   };

//   return { 
//     user: user ? { ...user, ...userProfile } : null,
//     userProfile, 
//     loading, 
//     role: userProfile?.role || null, 
//     isAuthenticated: !!user, 
//     signIn, 
//     signOut 
//   };
// };







// import { useState, useEffect, useCallback, useRef } from 'react';
// import { supabase } from '../lib/supabaseClient';

// export const useAuth = () => {
//   const [user, setUser] = useState(null);
//   const [userProfile, setUserProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const intervalRef = useRef(null); // Interval ला useRef मध्ये ठेवणे चांगले असते

//   const fetchProfile = useCallback(async (authUser) => {
//     if (!authUser) return null;
    
//     try {
//       const { data, error } = await supabase
//         .from('users')
//         .select('*')
//         .eq('id', authUser.id)
//         .maybeSingle();

//       if (error) {
//         console.error("Profile fetch error:", error.message);
//         return null;
//       }

//       if (data) {
//         setUserProfile(data);
//         return data;
//       }
//       return null;
//     } catch (err) {
//       console.error("Unexpected error fetching profile:", err);
//       return null;
//     }
//   }, []);

//   useEffect(() => {
//     const initialize = async () => {
//       setLoading(true);
//       try {
//         const { data: { session } } = await supabase.auth.getSession();
        
//         if (session?.user) {
//           setUser(session.user);
//           const profile = await fetchProfile(session.user);
          
//           // जर प्रोफाइल मिळाली नाही, तर ऑटो-रिप्लाय सुरू करा
//           if (!profile) {
//             if (intervalRef.current) clearInterval(intervalRef.current);
            
//             intervalRef.current = setInterval(async () => {
//               console.log("Auto-syncing profile in background...");
//               const p = await fetchProfile(session.user);
//               if (p) {
//                 console.log("Profile synced successfully!");
//                 clearInterval(intervalRef.current);
//                 setLoading(false);
//               }
//             }, 1500); // थोडा जास्त वेळ (1.5s) दिला आहे जेणेकरून DB ला वेळ मिळेल
//           } else {
//             setLoading(false);
//           }
//         } else {
//           setLoading(false);
//         }
//       } catch (e) {
//         console.error("Initialization error:", e);
//         setLoading(false);
//       }
//     };

//     initialize();

//     const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
//       if (session?.user) {
//         setUser(session.user);
//         await fetchProfile(session.user);
//       } else {
//         setUser(null);
//         setUserProfile(null);
//         if (intervalRef.current) clearInterval(intervalRef.current);
//       }
//       setLoading(false);
//     });

//     return () => {
//       subscription?.unsubscribe();
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, [fetchProfile]);

//   const signIn = async (email, password) => {
//     setLoading(true);
//     return await supabase.auth.signInWithPassword({ 
//       email: email.trim(), 
//       password 
//     });
//   };

//   const signOut = async () => {
//     if (intervalRef.current) clearInterval(intervalRef.current);
//     await supabase.auth.signOut();
//     setUser(null);
//     setUserProfile(null);
//   };

//   return { 
//     user, 
//     userProfile, 
//     loading, 
//     role: userProfile?.role || null, 
//     isAuthenticated: !!user, 
//     signIn,
//     signOut
//   };
// };


import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const isInitialized = useRef(false);

  const fetchProfile = useCallback(async (authUser) => {
    if (!authUser) return;
    try {
      let { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle();
      
      if (error) throw error;

      // Profile nasel tar create kara (Repair Logic)
      if (!data) {
        console.log("Profile missing, creating one...");
        const { data: newProfile, error: createError } = await supabase
          .from('users')
          .insert([
            { 
              id: authUser.id, 
              email: authUser.email, 
              // 'full_name' insert kara mhanje UI madhe barobar disel
              full_name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || 'New User',
              role: 'staff', // Default role change karu shakto garje nusar
              department: 'General'
            }
          ])
          .select()
          .single();

        if (createError) throw createError;
        data = newProfile;
      }

      setUserProfile(data);
    } catch (err) {
      console.error("Critical Sync Error:", err.message);
      // Fallback
      setUserProfile({ id: authUser.id, role: 'staff', email: authUser.email, full_name: 'Staff Member' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const initialize = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);
          await fetchProfile(session.user);
        } else {
          setLoading(false);
        }
      } catch (e) {
        setLoading(false);
      }
    };

    initialize();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => subscription?.unsubscribe();
  }, [fetchProfile]);

  const signIn = async (email, password) => {
    setLoading(true);
    return await supabase.auth.signInWithPassword({ 
      email: email.trim(), 
      password 
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setUserProfile(null);
    window.location.href = '/login';
  };

  return { 
    user: user ? { ...user, ...userProfile } : null,
    userProfile, 
    loading, 
    role: userProfile?.role || null, 
    isAuthenticated: !!user, 
    signIn, 
    signOut 
  };
};