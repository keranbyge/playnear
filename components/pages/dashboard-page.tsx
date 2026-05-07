"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Locate, LocateOff, Plus, TrendingUp, Trophy } from "lucide-react";
import { Filters } from "@/components/filters";
import { GameCard } from "@/components/game-card";
import { useNearbyGames } from "@/hooks/use-nearby-games";
import { usePlayNearStore } from "@/store/use-playnear-store";
import { useStats } from "@/hooks/use-stats";

export function DashboardPage() {
  const filteredGames = useNearbyGames();
  const { games, locationStatus, userLat } = usePlayNearStore();
  const stats = useStats();

  // Trending = games with the most joined players, top 3
  // Only shows games that actually have at least 1 player
  const trending = [...games]
    .sort((a, b) => b.joinedPlayers.length - a.joinedPlayers.length)
    .slice(0, 3)
    .filter((g) => g.joinedPlayers.length > 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

      {/* header */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
            <Flame className="h-3.5 w-3.5" />
            Nearby Active Games
          </p>
          <h1 className="mt-2 font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            Pick a game.<br className="sm:hidden" /> Show up.
          </h1>
          <p className="mt-3 max-w-xl font-mono text-[11px] leading-relaxed text-white/35">
            Live sessions around your location with realtime player counts, equipment notes, and chat rooms.
          </p>
        </div>
        <Link
          href="/create-game"
          className="inline-flex items-center gap-2 bg-[#FFD600] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-[0.15em] text-[#050505]
            hover:bg-[#ffe033] hover:shadow-[0_0_25px_rgba(255,214,0,0.5)] transition-all duration-200 self-start md:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Create Game
        </Link>
      </div>

      {/* location status banner */}
      {locationStatus === "loading" && (
        <div className="mb-4 flex items-center gap-2 border border-[#FFD600]/20 bg-[#FFD600]/5 px-4 py-2.5">
          <Locate className="h-3.5 w-3.5 animate-pulse text-[#FFD600]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#FFD600]/70">Detecting your location…</span>
        </div>
      )}
      {locationStatus === "granted" && userLat !== null && (
        <div className="mb-4 flex items-center gap-2 border border-[#FFD600]/20 bg-[#FFD600]/5 px-4 py-2.5">
          <Locate className="h-3.5 w-3.5 text-[#FFD600]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#FFD600]/70">Showing games near your location · sorted by distance</span>
        </div>
      )}
      {locationStatus === "denied" && (
        <div className="mb-4 flex items-center gap-2 border border-red-500/20 bg-red-500/5 px-4 py-2.5">
          <LocateOff className="h-3.5 w-3.5 text-red-400" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-red-400/70">Location denied — enable it in browser settings for nearby results</span>
        </div>
      )}

      <Filters />

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">

        {/* game feed */}
        <div className="grid gap-3 md:grid-cols-2 md:items-start">
          {filteredGames.length ? (
            filteredGames.map((game) => <GameCard key={game.gameId} game={game} />)
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center border border-[#FFD600]/12 bg-white/[0.02] p-14 text-center md:col-span-2"
            >
              <Trophy className="h-10 w-10 text-[#FFD600]/20" />
              <h3 className="mt-5 font-mono text-base font-black uppercase tracking-tight text-white">
                No games yet
              </h3>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-white/25">
                Be the first to create a game in your area.
              </p>
              <Link
                href="/create-game"
                className="mt-6 inline-flex items-center gap-2 border border-[#FFD600]/30 px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFD600]
                  hover:border-[#FFD600]/60 hover:bg-[#FFD600]/5 transition-all duration-200"
              >
                <Plus className="h-3 w-3" /> Create First Game
              </Link>
            </motion.div>
          )}
        </div>

        {/* sidebar */}
        <aside className="space-y-4">

          {/* trending */}
          <div className="border border-[#FFD600]/12 bg-white/[0.02] p-5">
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
              // Trending Now
            </p>
            {trending.length > 0 ? (
              <div className="space-y-2">
                {trending.map((game, i) => (
                  <Link
                    key={game.gameId}
                    href={`/games/${game.gameId}`}
                    className="flex items-center justify-between border border-[#FFD600]/8 bg-white/[0.02] p-3
                      hover:border-[#FFD600]/30 hover:bg-[#FFD600]/[0.03] transition-all duration-200"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-white truncate">{game.sport}</p>
                      <p className="font-mono text-[10px] text-white/30 truncate">{game.locationName}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#FFD600]/50">
                        {game.joinedPlayers.length} player{game.joinedPlayers.length !== 1 ? "s" : ""} joined
                      </p>
                    </div>
                    <span className="ml-3 flex-shrink-0 font-mono text-xl font-black text-[#FFD600]">#{i + 1}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center py-6 text-center">
                <TrendingUp className="h-7 w-7 text-[#FFD600]/15" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-white/20">
                  No trending games yet
                </p>
                <p className="mt-1 font-mono text-[10px] text-white/15">
                  Trending appears after players join games
                </p>
              </div>
            )}
          </div>

          {/* live stats */}
          <div className="border border-[#FFD600]/12 bg-white/[0.02] p-5">
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
              // Live Stats
            </p>
            <div className="space-y-3">
              {[
                { label: "Games Active",    value: stats === null ? null : games.length },
                { label: "Players Online",  value: stats === null ? null : stats.activePlayers },
                { label: "Games Hosted",    value: stats === null ? null : stats.gamesHosted }
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between border border-[#FFD600]/8 bg-white/[0.02] px-3 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">{label}</span>
                  {value === null ? (
                    <motion.span
                      className="font-mono text-sm font-black text-[#FFD600]/30"
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      —
                    </motion.span>
                  ) : (
                    <span className="font-mono text-sm font-black text-[#FFD600]">{value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </aside>
      </section>
    </div>
  );
}
