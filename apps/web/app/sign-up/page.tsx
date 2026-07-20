"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPass, setShowPass] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTarget = searchParams.get("redirect") || "/consumer/dashboard";

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const supabase = createClient();
    // Every new account is a CONSUMER by default — chef onboarding is only
    // ever reached via an explicit "Become a Chef" click (see BecomeChefLink).
    // The public.users profile row gets created automatically by the
    // handle_new_auth_user() trigger (supabase/migrations/0001_auth_link.sql).
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name: fullName, role: "CONSUMER" },
        emailRedirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(redirectTarget)}`,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setIsSubmitting(false);
      return;
    }

    router.push(redirectTarget);
  };

  const handleGoogleSignUp = async () => {
    setError(null);
    const supabase = createClient();
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(redirectTarget)}`,
      },
    });
    if (oauthError) setError(oauthError.message);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    border: "1.5px solid rgba(43,36,32,0.15)",
    borderRadius: 10,
    padding: "13px 16px",
    fontSize: 15,
    color: "#1A1A1A",
    background: "#fff",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: 20,
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        fontFamily: "'Inter', 'Google Sans', sans-serif",
        background: "#FAF6F0",
      }}
    >
      {/* ── LEFT: Illustration panel ── */}
      <div
        style={{
          flex: "0 0 48%",
          position: "relative",
          overflow: "hidden",
          borderRadius: "0 24px 24px 0",
          minHeight: "100vh",
        }}
      >
        <Image
          src="/Images/sign_inpic.jpeg"
          alt="Community enjoying a home-cooked feast together"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(30,20,10,0.05) 0%, rgba(30,20,10,0.18) 100%)",
          }}
        />
      </div>

      {/* ── RIGHT: Form panel (white) ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "40px 56px",
          background: "#ffffff",
          minHeight: "100vh",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "Georgia, serif",
            fontWeight: 900,
            fontSize: 22,
            color: "#D9622B",
            textDecoration: "none",
            display: "block",
          }}
        >
          SolBites
        </Link>

        {/* Form area */}
        <div style={{ maxWidth: 420, width: "100%" }}>
          <h1
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: "#1A1A1A",
              marginBottom: 8,
              lineHeight: 1.15,
            }}
          >
            Join the Community
          </h1>
          <p style={{ fontSize: 15, color: "rgba(43,36,32,0.55)", marginBottom: 36 }}>
            Experience the magic of home-cooked meals.
          </p>

          <form onSubmit={handleSignUp}>
            {/* Full Name */}
            <label
              style={{
                fontSize: 13,
                color: "rgba(43,36,32,0.65)",
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 8,
              }}
            >
              <span>👤</span> Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Alex Rivera"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#D9622B")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(43,36,32,0.15)")}
            />

            {/* Email */}
            <label
              style={{
                fontSize: 13,
                color: "rgba(43,36,32,0.65)",
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 8,
              }}
            >
              <span>✉</span> Email Address
            </label>
            <input
              type="email"
              required
              placeholder="alex@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#D9622B")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(43,36,32,0.15)")}
            />

            {/* Password */}
            <label
              style={{
                fontSize: 13,
                color: "rgba(43,36,32,0.65)",
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 8,
              }}
            >
              <span>🔒</span> Password
            </label>
            <div style={{ position: "relative", marginBottom: 28 }}>
              <input
                type={showPass ? "text" : "password"}
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ ...inputStyle, marginBottom: 0, paddingRight: 48 }}
                onFocus={(e) => (e.target.style.borderColor = "#D9622B")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(43,36,32,0.15)")}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 17,
                  color: "rgba(43,36,32,0.4)",
                  padding: 0,
                }}
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>

            {/* Create Account button */}
            {error && (
              <p style={{ color: "#C0392B", fontSize: 13, marginBottom: 16 }}>{error}</p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: "100%",
                padding: "15px",
                background: "#D9622B",
                color: "#fff",
                border: "none",
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 700,
                cursor: isSubmitting ? "default" : "pointer",
                opacity: isSubmitting ? 0.7 : 1,
                marginBottom: 24,
                fontFamily: "inherit",
                letterSpacing: "0.01em",
                transition: "opacity 0.2s, transform 0.1s",
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.99)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              {isSubmitting ? "Creating account…" : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: "rgba(43,36,32,0.12)" }} />
            <span style={{ fontSize: 11, color: "rgba(43,36,32,0.4)", letterSpacing: "0.07em", fontWeight: 600, whiteSpace: "nowrap" }}>
              OR SIGN UP WITH
            </span>
            <div style={{ flex: 1, height: 1, background: "rgba(43,36,32,0.12)" }} />
          </div>

          {/* OAuth buttons */}
          <div style={{ display: "flex", gap: 14, marginBottom: 28 }}>
            {/* Google */}
            <button
              type="button"
              onClick={handleGoogleSignUp}
              style={{
                flex: 1, padding: "13px",
                border: "1.5px solid rgba(43,36,32,0.15)",
                borderRadius: 50, background: "#fff", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 8, fontSize: 14, fontWeight: 600, color: "#1A1A1A",
                fontFamily: "inherit", transition: "background 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "#FAF6F0")}
              onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            {/* Apple — not wired up yet; Supabase supports it, but it needs an
                Apple Developer account + Services ID, which we don't have configured. */}
            <button
              type="button"
              disabled
              title="Coming soon"
              style={{
                flex: 1, padding: "13px",
                border: "1.5px solid rgba(43,36,32,0.15)",
                borderRadius: 50, background: "#fff", cursor: "not-allowed",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 8, fontSize: 14, fontWeight: 600, color: "rgba(26,26,26,0.35)",
                fontFamily: "inherit", opacity: 0.6,
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Apple
            </button>
          </div>

          {/* Sign in link */}
          <p style={{ textAlign: "center", fontSize: 14, color: "rgba(43,36,32,0.6)" }}>
            Already a member?{" "}
            <Link
              href={
                searchParams.get("redirect")
                  ? `/sign-in?redirect=${encodeURIComponent(searchParams.get("redirect")!)}`
                  : "/sign-in"
              }
              style={{ color: "#D9622B", fontWeight: 700, textDecoration: "none" }}
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer note */}
        <p style={{ fontSize: 12, color: "rgba(43,36,32,0.38)", textAlign: "center", lineHeight: 1.6 }}>
          Your data is encrypted and protected. By signing in, you agree to our{" "}
          <Link href="#" style={{ color: "rgba(43,36,32,0.55)", textDecoration: "underline" }}>
            Terms of Service
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
