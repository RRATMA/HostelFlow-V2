// /**
//  * Supabase Client Configuration
//  * 
//  * This file initializes and exports the Supabase client instance
//  * using environment variables for URL and anonymous key.
//  */

// import { createClient } from '@supabase/supabase-js';

// // Get Supabase credentials from environment variables
// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// // Validate that environment variables are set
// if (!supabaseUrl || !supabaseAnonKey) {
//   throw new Error(
//     'Missing Supabase environment variables. Please check your .env file.'
//   );
// }

// // Create and export Supabase client instance
// export const supabase = createClient(supabaseUrl, supabaseAnonKey);





// import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// // Jar URL empty asel tar fetch fail honarch
// if (!supabaseUrl) {
//   console.error("Supabase URL is missing! Check your .env file.");
// }

// export const supabase = createClient(supabaseUrl, supabaseAnonKey)


import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// जर URL नसेल तर रिकाम्या स्ट्रिंगऐवजी एरर टाळा
if (!supabaseUrl) {
  console.warn("VITE_SUPABASE_URL is missing! Check Vercel Environment Variables.");
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');