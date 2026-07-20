"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/lib/store/userStore";

/**
 * Mounted once in app/providers.tsx. Loads the current Supabase session on
 * first render, then keeps `userStore` in sync as the person signs in,
 * signs out, or their token refreshes — so any component can read
 * `useUserStore((s) => s.user)` without re-fetching the session itself.
 */
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useUserStore((s) => s.setUser);
  const setLoading = useUserStore((s) => s.setLoading);

  useEffect(() => {
    const supabase = createClient();

    async function loadProfile(authId: string) {
      const { data: profile } = await supabase
        .from("users")
        .select("user_id, name, email, role")
        .eq("auth_id", authId)
        .single();

      if (profile) {
        setUser({
          authId,
          userId: profile.user_id,
          name: profile.name,
          email: profile.email,
          role: profile.role,
        });
      }
      setLoading(false);
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadProfile(session.user.id);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [setUser, setLoading]);

  return <>{children}</>;
}
