import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

// Only create client if both URL and key are properly configured
export const supabase = (supabaseUrl && supabaseAnonKey && 
  supabaseUrl !== "https://placeholder.supabase.co" && 
  supabaseAnonKey !== "placeholder-key")
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
