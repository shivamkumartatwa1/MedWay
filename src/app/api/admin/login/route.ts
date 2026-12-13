import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const credentialsSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Enter a valid email and password." },
      { status: 400 },
    );
  }

  const parsed = credentialsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email and password." },
      { status: 400 },
    );
  }

  let supabase;
  try {
    supabase = await createSupabaseServerClient();
  } catch (error) {
    console.error(
      "Supabase admin authentication is not configured:",
      error instanceof Error ? error.message : "Unknown configuration error",
    );
    return NextResponse.json(
      { error: "Sign-in is temporarily unavailable." },
      { status: 503 },
    );
  }

  let authResult;
  try {
    authResult = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
  } catch (signInError) {
    console.error(
      "Supabase admin sign-in request failed:",
      signInError instanceof Error ? signInError.message : "Unknown error",
    );
    return NextResponse.json(
      { error: "Sign-in is temporarily unavailable." },
      { status: 503 },
    );
  }

  const { data, error } = authResult;
  if (error || !data.user) {
    return NextResponse.json(
      { error: "Email or password is incorrect." },
      { status: 401 },
    );
  }

  const allowedEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (
    data.user.app_metadata.role !== "admin" ||
    !data.user.email ||
    !allowedEmails.includes(data.user.email.toLowerCase())
  ) {
    await supabase.auth.signOut();
    return NextResponse.json(
      { error: "This account is not authorized for the admin dashboard." },
      { status: 403 },
    );
  }

  return NextResponse.json({ message: "Signed in." });
}
