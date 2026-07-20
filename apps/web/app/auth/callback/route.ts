import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Google OAuth redirects here with a ?code= after the user approves sign-in.
// We exchange that code for a real session, then send them on their way.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = searchParams.get("redirect") || "/consumer/dashboard";

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${redirectTo}`);
    }
  }

  // Something went wrong — send them back to sign-in with an error flag
  // rather than silently failing.
  return NextResponse.redirect(`${origin}/sign-in?error=oauth_failed`);
}
