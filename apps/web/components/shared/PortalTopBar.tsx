"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/lib/store/userStore";

export default function PortalTopBar({ role }: { role: "consumer" | "chef" }) {
  const router = useRouter();
  const user = useUserStore((s) => s.user);
  const setUser = useUserStore((s) => s.setUser);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    router.push("/");
  };

  return (
    <header className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-ink/10">
      <Link href="/" className="font-display font-900 text-xl">
        SolBites
      </Link>
      <div className="flex items-center gap-4 text-sm text-ink/60">
        {user && <span className="hidden sm:inline">{user.name}</span>}
        <span className="rounded-control bg-ink/5 px-3 py-1">
          {role === "consumer" ? "Consumer" : "Chef"} mode
        </span>
        <button onClick={handleSignOut} className="hover:text-primary">
          Sign out
        </button>
      </div>
    </header>
  );
}
