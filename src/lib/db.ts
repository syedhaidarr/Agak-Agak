import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * The browser never talks to the database (spec part 8).
 * All reads and writes go through route handlers using the service-role key.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfigured(): boolean {
  return Boolean(url && serviceKey);
}

export function getSupabase(): SupabaseClient {
  if (!url || !serviceKey) {
    throw new Error("Supabase is not configured");
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
