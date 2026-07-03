import type { User } from "@supabase/supabase-js";
import { createClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";

// Returns the signed-in user only if they are in the admins allowlist.
// Relies on the RLS policy on `admins` (readable only when is_admin() is true),
// so a non-admin session reads back zero rows and is rejected here.
export async function getAdminUser(): Promise<User | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) return null;

  const { data } = await supabase
    .from("admins")
    .select("email")
    .eq("email", user.email)
    .maybeSingle();

  return data ? user : null;
}
