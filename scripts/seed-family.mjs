// Seed one private family with a long random code (at least 128 bits).
// Usage: node scripts/seed-family.mjs [name]
// Reads NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from .env.local.

import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  try {
    const text = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
    }
  } catch {
    // no .env.local; rely on the real environment
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const name = process.argv[2] || null;
const supabase = createClient(url, key, { auth: { persistSession: false } });

// 128 bits of randomness, url-safe
const code = crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "");

const { data, error } = await supabase
  .from("families")
  .insert({ code, name })
  .select("id, code, name")
  .single();

if (error) {
  console.error("Insert failed:", error.message);
  process.exit(1);
}

console.log("Family created.");
console.log("id:", data.id);
console.log("name:", data.name);
console.log("code:", data.code);
console.log("Family link (keep private):", `${url.includes("localhost") ? "http://localhost:3000" : "https://YOUR-APP.vercel.app"}/f/${data.code}`);
