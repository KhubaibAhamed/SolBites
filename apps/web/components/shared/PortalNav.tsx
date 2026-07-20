"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const CONSUMER_LINKS = [
  { href: "/consumer/dashboard", label: "Dashboard" },
  { href: "/discover", label: "Browse chefs" },
  { href: "/consumer/account", label: "Account & billing" },
];

const CHEF_LINKS = [
  { href: "/chef-dashboard", label: "Dashboard" },
  { href: "/chef-dashboard/menu", label: "Menu & plans" },
  { href: "/chef-dashboard/orders", label: "Active orders" },
  { href: "/chef-dashboard/forecast", label: "AI forecast" },
  { href: "/chef-dashboard/analytics", label: "Revenue" },
];

export default function PortalNav({ role }: { role: "consumer" | "chef" }) {
  const pathname = usePathname();
  const links = role === "consumer" ? CONSUMER_LINKS : CHEF_LINKS;

  return (
    <nav className="w-full md:w-56 shrink-0 md:border-r border-ink/10 md:pr-6 md:min-h-[calc(100vh-88px)]">
      <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-control px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-primary text-cream font-medium"
                  : "text-ink/70 hover:bg-ink/5"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
