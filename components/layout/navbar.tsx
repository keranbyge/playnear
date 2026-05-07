"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/dashboard", label: "Games"  },
  { href: "/map",       label: "Map"    },
  { href: "/admin",     label: "Admin", icon: ShieldCheck }
];

export function Navbar() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#FFD600]/10 bg-[#050505]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center bg-[#FFD600]">
            <MapPin className="h-4 w-4 text-[#050505]" />
          </div>
          <span className="font-mono text-sm font-bold uppercase tracking-[0.15em] text-white">PlayNear</span>
        </Link>

        {/* nav links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-200",
                path === href ? "text-[#FFD600]" : "text-white/40 hover:text-white/80"
              )}
            >
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {label}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}
