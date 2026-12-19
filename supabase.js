import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cfg = window.SENDANG_CONFIG || {};
export const isConfigured = Boolean(
  cfg.supabaseUrl && cfg.supabaseAnonKey &&
  !cfg.supabaseUrl.includes("YOUR_") && !cfg.supabaseAnonKey.includes("YOUR_")
);
export const supabase = isConfigured
  ? createClient(cfg.supabaseUrl, cfg.supabaseAnonKey)
  : null;
export function requireSupabase() {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi. Isi URL dan anon key pada config.js.");
  return supabase;
}
