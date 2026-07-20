import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/types/database.types";

/**
 * Supabase client for use in Client Components ("use client" files).
 * Reads the public URL + anon key — safe to expose, since Row Level
 * Security (see supabase/migrations/0002_rls_policies.sql) is what
 * actually restricts what each request can read/write.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
