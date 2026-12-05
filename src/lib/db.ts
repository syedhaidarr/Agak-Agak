import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { getMockDb, isMockMode } from "./mock-db";

/**
 * The browser never talks to the database (spec part 8).
 * All reads and writes go through route handlers using the service-role key.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Dev-only in-memory mock so the UI can be walked without a database.
// Enabled with AGAK_DEV_MOCK=1; never active in production (NODE_ENV check).
const useMock =
  process.env.AGAK_DEV_MOCK === "1" && process.env.NODE_ENV !== "production";

export function supabaseConfigured(): boolean {
  return Boolean((url && serviceKey) || useMock);
}

export { isMockMode };

export function getSupabase(): SupabaseClient {
  if (isMockMode()) {
    return getMockDb() as unknown as SupabaseClient;
  }
  if (!url || !serviceKey) {
    throw new Error("Supabase is not configured");
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
