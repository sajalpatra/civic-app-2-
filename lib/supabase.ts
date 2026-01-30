import { createClient } from "@supabase/supabase-js";

// Get Supabase configuration from environment variables
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Please check your .env file."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// WARNING: Service role operations should be moved to a secure backend API
// NEVER expose service role keys in a mobile app - they bypass all RLS policies
// For now, this is removed for security. Implement admin operations via a backend service.

// Database types
export interface Report {
  id: string;
  user_id?: string;
  title: string;
  description: string;
  category: string;
  location_latitude?: number;
  location_longitude?: number;
  location_accuracy?: number;
  address: string;
  photos: string[];
  audio_uri?: string;
  status: "draft" | "submitted" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  created_at: string;
  updated_at: string;
  resolved_at?: string;
}

export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}
