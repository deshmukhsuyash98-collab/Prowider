"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, Send, Wrench } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";

const LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/request-service", label: "Request service", icon: Send },
  { href: "/dashboard", label: "Provider dashboard", icon: LayoutDashboard },
  { href: "/test-tools", label: "Test tools", icon: Wrench },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="chai-header sticky top-0 z-30 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-12">
        <Link href="/" className="group flex items-center gap-2.5 font-onest font-semibold text-slate-900">
          <img
            src="/logo.png"
            alt="Prowider logo"
            className="h-8 w-8 rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-base tracking-tight">Prowider</span>
        </Link>
        <nav className="flex items-center gap-1.5">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href === "/dashboard" && pathname.startsWith("/dashboard"));
            return (
              <Link
                key={href}
                href={href}
                className={`btn-tactile inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium ${
                  active ? "chai-nav-active" : "text-slate-600 hover:text-orange-500"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  );
}
