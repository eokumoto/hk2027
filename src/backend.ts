import { createClient } from '@supabase/supabase-js';
export const tripId = import.meta.env.VITE_TRIP_ID as string;
export const loginEmail = import.meta.env.VITE_SHARED_LOGIN_EMAIL as string;
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const supabase = url && key && tripId && loginEmail
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;
