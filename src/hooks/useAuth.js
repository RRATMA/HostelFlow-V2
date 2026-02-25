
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







import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (authUser) => {
    if (!authUser) return null;
    
    // Database madhun profile ana
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();

    if (data) {
      setUserProfile(data);
      return data;
    }
    return null;
  }, []);

  useEffect(() => {
    let interval;

    const initialize = async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        setUser(session.user);
        const profile = await fetchProfile(session.user);
        
        // जर प्रोफाइल नाही मिळाली, तर दर १ सेकंदाला चेक करा (Auto-Retry)
        if (!profile) {
          interval = setInterval(async () => {
            console.log("Auto-syncing profile...");
            const p = await fetchProfile(session.user);
            if (p) {
              clearInterval(interval);
              setLoading(false);
            }
          }, 1000);
        } else {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    initialize();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user);
      } else {
        setUser(null);
        setUserProfile(null);
        clearInterval(interval);
      }
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
      if (interval) clearInterval(interval);
    };
  }, [fetchProfile]);

  return { 
    user, 
    userProfile, 
    loading, 
    role: userProfile?.role || null, 
    isAuthenticated: !!user, 
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signOut: () => supabase.auth.signOut()
  };
};