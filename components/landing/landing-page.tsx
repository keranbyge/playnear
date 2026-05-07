"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  MapPin, Zap, MessageSquare, Users, Navigation2,
  Target, Globe, ChevronRight, Github, Twitter, Instagram
} from "lucide-react";
import { useStats } from "@/hooks/use-stats";
import { subscribeNearbyGames } from "@/services/games";
import { usePlayNearStore } from "@/store/use-playnear-store";
import type { GameSession } from "@/types";

/* ── animation helpers ── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.6, delay }
});

/* ── reusable components ── */
function NeonDivider() {
  return <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FFD600]/50 to-transparent" />;
}

function GlowButton({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold tracking-[0.15em] uppercase transition-all duration-200 font-mono
        ${outline
          ? "border border-[#FFD600]/50 text-[#FFD600] hover:border-[#FFD600] hover:bg-[#FFD600]/8 hover:shadow-[0_0_20px_rgba(255,214,0,0.25)]"
          : "bg-[#FFD600] text-[#050505] hover:bg-[#ffe033] hover:shadow-[0_0_30px_rgba(255,214,0,0.55),0_0_60px_rgba(255,214,0,0.25)]"
        }`}
    >
      {children}
    </Link>
  );
}

function CyberCard({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <motion.div
      whileHover={{ y: -4, borderColor: "rgba(255,214,0,0.4)" }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative flex h-full flex-col overflow-hidden
        border border-[#FFD600]/10 bg-[#0a0a0a] p-7
        hover:bg-[#FFD600]/[0.025] hover:shadow-[0_0_40px_rgba(255,214,0,0.08),inset_0_0_40px_rgba(255,214,0,0.02)]
        transition-all duration-300"
    >
      {/* top-left corner accent */}
      <span className="pointer-events-none absolute left-0 top-0 h-px w-12 bg-[#FFD600]/40
        group-hover:w-full transition-all duration-500" />
      <span className="pointer-events-none absolute left-0 top-0 h-12 w-px bg-[#FFD600]/40
        group-hover:h-full transition-all duration-500" />

      {/* icon */}
      <div className="mb-5 flex h-11 w-11 flex-shrink-0 items-center justify-center
        border border-[#FFD600]/20 bg-[#FFD600]/6 text-[#FFD600]
        group-hover:border-[#FFD600]/50 group-hover:bg-[#FFD600]/10
        group-hover:shadow-[0_0_16px_rgba(255,214,0,0.25)] transition-all duration-300">
        <Icon className="h-[18px] w-[18px]" />
      </div>

      {/* title */}
      <h3 className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">
        {title}
      </h3>

      {/* description */}
      <p className="flex-grow font-mono text-[11px] leading-[1.8] text-white/35">
        {text}
      </p>
    </motion.div>
  );
}

function GridBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,214,0,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,214,0,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px"
      }}
    />
  );
}

/* ── data ── */
const features = [
  { icon: MapPin,       title: "GPS Matchmaking",    text: "Finds active games within your radius ranked by distance, sport, and skill level." },
  { icon: MessageSquare,title: "Real-time Chat",     text: "Live game rooms with typing indicators, timestamps, and player presence." },
  { icon: Zap,          title: "Instant Team Fill",  text: "One tap to join. Slots fill in minutes, not days." },
  { icon: Target,       title: "Verified Hosts",     text: "Ratings, badges, and admin tools keep every session trustworthy." },
  { icon: Navigation2,  title: "Turn-by-Turn Nav",   text: "Direct navigation links to every game location." },
  { icon: Globe,        title: "Multi-City Network", text: "Active communities across 40+ cities and growing." }
];

const sports = [
  { name: "Cricket",    emoji: "🏏" },
  { name: "Football",   emoji: "⚽" },
  { name: "Badminton",  emoji: "🏸" },
  { name: "Chess",      emoji: "♟️" },
  { name: "Volleyball", emoji: "🏐" },
  { name: "BGMI",       emoji: "🎮" }
];

/* ── page ── */
export function LandingPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const liveStats = useStats();
  const [liveGames, setLiveGames] = useState<GameSession[]>([]);
  const isAuthenticated = usePlayNearStore((s) => s.isAuthenticated);
  const authReady = usePlayNearStore((s) => s.authReady);

  useEffect(() => subscribeNearbyGames(setLiveGames), []);

  const stats = [
    {
      value: liveStats === null ? "—" : String(liveStats.activePlayers),
      label: "Active Players"
    },
    {
      value: liveStats === null ? "—" : String(liveStats.gamesHosted),
      label: "Games Hosted"
    },
    {
      value: liveStats === null ? "—" : String(liveStats.citiesConnected),
      label: "Cities Connected"
    },
    {
      value: liveStats === null ? "—" : liveStats.avgFillMinutes === null ? "0" : `${liveStats.avgFillMinutes}m`,
      label: "Avg. Team Fill Time"
    }
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050505] text-white font-sans">

      {/* noise overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.022]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px"
        }}
      />

      {/* ── NAVBAR ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#FFD600]/10 bg-[#050505]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center bg-[#FFD600]">
              <MapPin className="h-4 w-4 text-[#050505]" />
            </div>
            <span className="font-mono text-sm font-bold tracking-[0.15em] uppercase text-white">PlayNear</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {["About", "Features", "Community"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 hover:text-[#FFD600] transition-colors duration-200">
                {item}
              </a>
            ))}
          </nav>

          {authReady && isAuthenticated ? (
            <Link href="/dashboard"
              className="bg-[#FFD600] px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#050505]
                hover:bg-[#ffe033] hover:shadow-[0_0_15px_rgba(255,214,0,0.4)] transition-all duration-200">
              Dashboard
            </Link>
          ) : (
            <Link href="/auth"
              className="border border-[#FFD600]/40 px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#FFD600]
                hover:border-[#FFD600] hover:bg-[#FFD600]/8 hover:shadow-[0_0_15px_rgba(255,214,0,0.2)] transition-all duration-200">
              Login
            </Link>
          )}
        </div>
      </header>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden pt-14">
        <GridBackground />

        {/* radial glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/5 blur-[120px]" />
          <div className="absolute left-1/4 top-1/3 h-[300px] w-[300px] rounded-full bg-[#FFD600]/3 blur-[80px]" />
        </div>

        {/* scan line */}
        <motion.div
          className="pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD600]/30 to-transparent"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
          {/* badge */}
          <motion.div {...fadeIn(0)} className="mb-8 inline-flex items-center gap-2 border border-[#FFD600]/25 bg-[#FFD600]/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFD600]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
              Real Players · Real Games · Real City
            </span>
          </motion.div>

          {/* headline */}
          <motion.h1
            {...fadeUp(0.1)}
            className="mx-auto max-w-5xl font-mono text-5xl font-black uppercase leading-[0.95] tracking-tight text-white
              sm:text-7xl lg:text-[96px]"
          >
            <span className="block">No More</span>
            <span className="block text-[#FFD600]" style={{ textShadow: "0 0 60px rgba(255,214,0,0.5), 0 0 120px rgba(255,214,0,0.2)" }}>
              Waiting,
            </span>
            <span className="block">Only Real</span>
            <span className="block">Players.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.25)} className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/45">
            Find nearby players instantly and start playing real games in your city.
            Cricket, football, chess, badminton — your squad is already out there.
          </motion.p>

          <motion.div {...fadeUp(0.35)} className="mt-10 flex justify-center">
            {authReady && isAuthenticated ? (
              <>
                <GlowButton href="/dashboard">
                  Find Players <ChevronRight className="h-3.5 w-3.5" />
                </GlowButton>
                <span className="ml-4">
                  <GlowButton href="/create-game" outline>
                    Create Game
                  </GlowButton>
                </span>
              </>
            ) : (
              <GlowButton href="/auth/signup">
                Get Started <ChevronRight className="h-3.5 w-3.5" />
              </GlowButton>
            )}
          </motion.div>

          {/* floating stat pills */}
          <motion.div {...fadeIn(0.5)} className="mt-16 flex flex-wrap items-center justify-center gap-6">
            {[
              [liveStats === null ? "—" : String(liveStats.activePlayers), "players matched"],
              [liveStats === null ? "—" : String(liveStats.citiesConnected), "cities"],
              [liveStats === null ? "—" : liveStats.avgFillMinutes === null ? "0 min" : `${liveStats.avgFillMinutes} min`, "avg team fill"]
            ].map(([val, label]) => (
              <div key={label} className="flex items-center gap-2 border border-white/8 bg-white/[0.03] px-4 py-2">
                <span className="font-mono text-sm font-bold text-[#FFD600]">{val}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/35">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
      </section>

      <NeonDivider />

      {/* ── FEATURES ── */}
      <section id="features" className="relative py-24 lg:py-32">
        <GridBackground className="opacity-40" />

        {/* top + bottom gradient fade so grid lines don't bleed into adjacent sections */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050505] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505] to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6">

          {/* section header */}
          <motion.div {...fadeUp()} className="mb-14 max-w-xl">
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFD600]">
              // Features
            </p>
            <h2 className="font-mono text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built for the<br />
              <span className="text-[#FFD600]" style={{ textShadow: "0 0 30px rgba(255,214,0,0.35)" }}>
                real world.
              </span>
            </h2>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-white/30">
              Every feature is designed around how real players actually find, join, and play games.
            </p>
          </motion.div>

          {/* card grid — 1 col mobile / 2 col tablet / 3 col desktop */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp(i * 0.06)}
                className="flex"
              >
                <CyberCard {...f} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ── ABOUT ── */}
      <section id="about" className="relative overflow-hidden py-40">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#FFD600]/3 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp()} className="max-w-4xl">
            <p className="mb-6 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#FFD600]">// About</p>
            <h2 className="font-mono text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-8xl">
              We Connect<br />
              Players From<br />
              <span className="text-[#FFD600]" style={{ textShadow: "0 0 40px rgba(255,214,0,0.4)" }}>
                The Real World.
              </span>
            </h2>
            <motion.p {...fadeUp(0.2)} className="mt-10 max-w-xl text-base leading-relaxed text-white/40">
              PlayNear is not another social app. It's a live coordination layer for physical sports —
              connecting people who want to play right now, right here, with real humans nearby.
            </motion.p>
            <motion.div {...fadeUp(0.3)} className="mt-10">
              {authReady && isAuthenticated ? (
                <GlowButton href="/dashboard">
                  Go to Dashboard <ChevronRight className="h-3.5 w-3.5" />
                </GlowButton>
              ) : (
                <GlowButton href="/auth/signup">
                  Join the network <ChevronRight className="h-3.5 w-3.5" />
                </GlowButton>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <NeonDivider />

      {/* ── MAP SECTION ── */}
      <section className="relative py-24 lg:py-32">
        <GridBackground className="opacity-40" />
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp()} className="mb-12 text-center">
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFD600]">// Live Map</p>
            <h2 className="font-mono text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
              Games happening<br />
              <span className="text-[#FFD600]">near you, now.</span>
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp(0.15)}
            className="relative mx-auto max-w-4xl border border-[#FFD600]/15 bg-[#0a0a0a] p-1 shadow-[0_0_60px_rgba(255,214,0,0.06)]"
          >
            <div
              className="relative h-[420px] overflow-hidden"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,214,0,0.05) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,214,0,0.05) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px"
              }}
            >
              {/* edge fades */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]/60 pointer-events-none" />

              {liveGames.length === 0 ? (
                /* ── EMPTY STATE ── */
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-14 w-14 items-center justify-center border border-[#FFD600]/15 bg-[#FFD600]/5"
                  >
                    <MapPin className="h-6 w-6 text-[#FFD600]/40" />
                  </motion.div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/25">
                    No active games nearby yet
                  </p>
                  <p className="font-mono text-[10px] text-white/15">
                    Published games will appear here
                  </p>
                </div>
              ) : (
                /* ── REAL PINS ── */
                <>
                  {/* subtle center glow only when games exist */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/4 blur-[50px]" />

                  {liveGames.map((game, i) => {
                    // distribute pins evenly across the visible area
                    const positions = [
                      { top: "28%", left: "42%" },
                      { top: "52%", left: "58%" },
                      { top: "38%", left: "22%" },
                      { top: "62%", left: "35%" },
                      { top: "22%", left: "65%" },
                      { top: "70%", left: "55%" },
                    ];
                    const pos = positions[i % positions.length];
                    return (
                      <motion.div
                        key={game.gameId}
                        className="absolute"
                        style={{ top: pos.top, left: pos.left }}
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, type: "spring", stiffness: 220, damping: 18 }}
                      >
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                          className="relative"
                        >
                          <div className="absolute -inset-2 animate-ping rounded-full bg-[#FFD600]/15" />
                          <div className="relative flex h-8 w-8 items-center justify-center bg-[#FFD600] shadow-[0_0_18px_rgba(255,214,0,0.55)]">
                            <MapPin className="h-4 w-4 text-[#050505]" />
                          </div>
                          <div className="mt-1 whitespace-nowrap border border-[#FFD600]/30 bg-[#050505]/90 px-2 py-0.5 text-center font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFD600]">
                            {game.sport}
                          </div>
                        </motion.div>
                      </motion.div>
                    );
                  })}

                  {/* live counter — only shown when games exist */}
                  <div className="absolute left-4 top-4 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFD600]" />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFD600]/60">
                      Live · {liveGames.length} active {liveGames.length === 1 ? "game" : "games"}
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <NeonDivider />

      {/* ── SPORTS ── */}
      <section className="relative py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp()} className="mb-16 text-center">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#FFD600]">// Sports</p>
            <h2 className="font-mono text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
              Your game.<br /><span className="text-[#FFD600]">Your rules.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {sports.map((sport, i) => (
              <motion.div
                key={sport.name}
                {...fadeUp(i * 0.06)}
                whileHover={{ y: -6, borderColor: "rgba(255,214,0,0.6)" }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col items-center gap-3 border border-[#FFD600]/12 bg-white/[0.02] py-8
                  hover:bg-[#FFD600]/[0.04] hover:shadow-[0_0_25px_rgba(255,214,0,0.12)] cursor-pointer transition-all duration-300"
              >
                <span className="text-3xl">{sport.emoji}</span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 group-hover:text-[#FFD600] transition-colors">
                  {sport.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ── COMMUNITY / STATS ── */}
      <section id="community" className="relative overflow-hidden py-40">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/4 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp()} className="mb-20 text-center">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#FFD600]">// Community</p>
            <h2 className="font-mono text-5xl font-black uppercase tracking-tight text-white sm:text-7xl">
              The numbers<br /><span className="text-[#FFD600]">speak.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-px border border-[#FFD600]/10 bg-[#FFD600]/10 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUp(i * 0.1)}
                className="flex flex-col items-center justify-center bg-[#050505] py-14 px-6 text-center"
              >
                {liveStats === null ? (
                  <motion.span
                    className="font-mono text-5xl font-black text-[#FFD600]/30 sm:text-6xl"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  >
                    —
                  </motion.span>
                ) : (
                  <span
                    className="font-mono text-5xl font-black text-[#FFD600] sm:text-6xl"
                    style={{ textShadow: "0 0 40px rgba(255,214,0,0.4)" }}
                  >
                    {stat.value}
                  </span>
                )}
                <span className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/35">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ── CTA ── */}
      <section className="relative overflow-hidden py-40">
        <GridBackground />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[#FFD600]/5 blur-[80px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.h2 {...fadeUp()} className="font-mono text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Start Playing<br />
            <span className="text-[#FFD600]" style={{ textShadow: "0 0 60px rgba(255,214,0,0.5)" }}>
              Today.
            </span>
          </motion.h2>
          <motion.p {...fadeUp(0.15)} className="mx-auto mt-8 max-w-md text-base leading-relaxed text-white/40">
            Your next game is already waiting. Find it, join it, play it.
          </motion.p>
          <motion.div {...fadeUp(0.25)} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {authReady && isAuthenticated ? (
              <>
                <GlowButton href="/dashboard">
                  Find Nearby Games <ChevronRight className="h-3.5 w-3.5" />
                </GlowButton>
                <GlowButton href="/create-game" outline>
                  Create a Game
                </GlowButton>
              </>
            ) : (
              <>
                <GlowButton href="/auth/signup">
                  Create Free Account <ChevronRight className="h-3.5 w-3.5" />
                </GlowButton>
                <GlowButton href="/auth" outline>
                  Login
                </GlowButton>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <NeonDivider />

      {/* ── FOOTER ── */}
      <footer className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center bg-[#FFD600]">
                <MapPin className="h-4 w-4 text-[#050505]" />
              </div>
              <span className="font-mono text-sm font-bold uppercase tracking-[0.15em] text-white">PlayNear</span>
            </div>

            <div className="flex items-center gap-6">
              {[
                { icon: Github,    name: "github",    href: "#" },
                { icon: Twitter,   name: "twitter",   href: "#" },
                { icon: Instagram, name: "instagram", href: "#" }
              ].map(({ icon: Icon, name, href }) => (
                <a key={name} href={href}
                  className="text-white/30 hover:text-[#FFD600] transition-colors duration-200">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#FFD600]/10 pt-8 sm:flex-row">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/25">
              © 2026 PlayNear. Built for spontaneous play.
            </p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Contact"].map((item) => (
                <a key={item} href="#"
                  className="font-mono text-[11px] uppercase tracking-widest text-white/25 hover:text-[#FFD600] transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
