"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTarget = searchParams.get("redirect") || "/consumer/dashboard";

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setIsSubmitting(false);
      return;
    }

    router.push(redirectTarget);
  };

  const handleGoogleSignIn = async () => {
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
          src="/Images/login_pic.jpeg"
          alt="Chef cooking a delicious meal"
          fill
          style={{ objectFit: "cover", objectPosition: "center top" }}
          priority
        />
        {/* subtle warm overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(250,246,240,0.08) 0%, rgba(250,246,240,0.18) 100%)",
          }}
        />
      </div>

      {/* ── RIGHT: Form panel ── */}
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
        <div style={{ maxWidth: 400, width: "100%" }}>
          <h1
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: "#1A1A1A",
              marginBottom: 8,
              lineHeight: 1.15,
            }}
          >
            Welcome Back
          </h1>
          <p style={{ fontSize: 15, color: "rgba(43,36,32,0.55)", marginBottom: 36 }}>
            Sign in to continue your culinary journey.
          </p>

          <form onSubmit={handleSignIn}>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="chef@solbites.com"
              style={{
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
              }}
              onFocus={(e) => (e.target.style.borderColor = "#D9622B")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(43,36,32,0.15)")}
            />

            {/* Password */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <label
                style={{
                  fontSize: 13,
                  color: "rgba(43,36,32,0.65)",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>🔒</span> Password
              </label>
              <Link
                href="#"
                style={{
                  fontSize: 13,
                  color: "#D9622B",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                Forgot password?
              </Link>
            </div>
            <div style={{ position: "relative", marginBottom: 28 }}>
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: "100%",
                  border: "1.5px solid rgba(43,36,32,0.15)",
                  borderRadius: 10,
                  padding: "13px 48px 13px 16px",
                  fontSize: 15,
                  color: "#1A1A1A",
                  background: "#fff",
                  outline: "none",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s",
                }}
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

            {/* Login button */}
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
              {isSubmitting ? "Signing in…" : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div style={{ flex: 1, height: 1, background: "rgba(43,36,32,0.12)" }} />
            <span style={{ fontSize: 12, color: "rgba(43,36,32,0.4)", letterSpacing: "0.06em", fontWeight: 600 }}>
              OR CONTINUE WITH
            </span>
            <div style={{ flex: 1, height: 1, background: "rgba(43,36,32,0.12)" }} />
          </div>

          {/* OAuth buttons */}
          <div style={{ display: "flex", gap: 14, marginBottom: 28 }}>
            <button
              onClick={handleGoogleSignIn}
              type="button"
              style={{
                flex: 1,
                padding: "13px",
                border: "1.5px solid rgba(43,36,32,0.15)",
                borderRadius: 50,
                background: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 600,
                color: "#1A1A1A",
                fontFamily: "inherit",
                transition: "background 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "#FAF6F0")}
              onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
            >
              {/* Google G icon */}
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button
              type="button"
              disabled
              title="Coming soon"
              style={{
                flex: 1,
                padding: "13px",
                border: "1.5px solid rgba(43,36,32,0.15)",
                borderRadius: 50,
                background: "#fff",
                cursor: "not-allowed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 600,
                color: "rgba(26,26,26,0.35)",
                fontFamily: "inherit",
                opacity: 0.6,
              }}
            >
              {/* Apple icon — not wired up yet, needs an Apple Developer account */}
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Apple
            </button>
          </div>

          {/* Sign up link */}
          <p style={{ textAlign: "center", fontSize: 14, color: "rgba(43,36,32,0.6)" }}>
            Don&apos;t have an account?{" "}
            <Link
              href={
                searchParams.get("redirect")
                  ? `/sign-up?redirect=${encodeURIComponent(searchParams.get("redirect")!)}`
                  : "/sign-up"
              }
              style={{ color: "#D9622B", fontWeight: 700, textDecoration: "none" }}
            >
              Sign up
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
