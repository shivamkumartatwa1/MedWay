import "server-only";

import { AuthSessionMissingError } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAdminSession() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    if (error instanceof AuthSessionMissingError) {
      return null;
    }

    throw new Error("Could not verify the administrator session.");
  }

  const user = data.user;
  const allowedEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (
    !user ||
    user.app_metadata.role !== "admin" ||
    !user.email ||
    !allowedEmails.includes(user.email.toLowerCase())
  ) {
    return null;
  }

  return { supabase, user };
}
