"use client";

import { useRouter } from "next/navigation";
import { useUserStore } from "@/lib/store/userStore";

// Used anywhere the site offers a "Become a Chef" action (top nav, the
// Impact section CTA, etc). Chef onboarding should never be the default
// landing spot after sign-up/sign-in — it's only reached by an explicit
// click here:
//   - signed out  -> sign in first, then land on chef onboarding
//   - signed in   -> go straight to chef onboarding
export default function BecomeChefLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = useUserStore((s) => s.user);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!user) {
      router.push("/sign-in?redirect=/chef-onboarding");
    } else {
      router.push("/chef-onboarding");
    }
  };

  return (
    <a href="/chef-onboarding" onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
