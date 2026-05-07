"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarPlus, Home, Map, MessageCircle, User } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { cn } from "@/lib/utils";

const mobileItems = [
  { href: "/dashboard",  icon: Home,        label: "Home"    },
  { href: "/map",        icon: Map,         label: "Map"     },
  { href: "/create-game",icon: CalendarPlus,label: "Create"  },
  { href: "/games/g1",   icon: MessageCircle,label: "Chat"   },
  { href: "/profile",    icon: User,        label: "Profile" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <main className="pb-24 md:pb-8">{children}</main>

      {/* mobile FAB */}
      <Link
        href="/create-game"
        aria-label="Create game"
        className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center bg-[#FFD600] shadow-[0_0_30px_rgba(255,214,0,0.5)] transition-all hover:shadow-[0_0_50px_rgba(255,214,0,0.7)] md:hidden"
      >
        <CalendarPlus className="h-6 w-6 text-[#050505]" />
      </Link>

      {/* bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#FFD600]/10 bg-[#050505]/95 backdrop-blur-xl md:hidden">
        <div className="grid h-16 grid-cols-5">
          {mobileItems.map((item) => {
            const active = path === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-widest transition-colors",
                  active ? "text-[#FFD600]" : "text-white/30 hover:text-white/60"
                )}
              >
                <item.icon className={cn("h-5 w-5", active && "drop-shadow-[0_0_6px_rgba(255,214,0,0.8)]")} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
