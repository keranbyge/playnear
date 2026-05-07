"use client";

import { motion } from "framer-motion";
import { Ban, ShieldAlert, Trash2 } from "lucide-react";
import { games, users } from "@/lib/dummy-data";

export function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Admin Terminal</p>
        <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">Admin Dashboard.</h1>
        <p className="mt-3 font-mono text-[11px] text-white/35">Moderate reports, remove fake games, ban users, and monitor activity.</p>
      </div>

      {/* stats */}
      <div className="mb-6 grid gap-px border border-[#FFD600]/10 bg-[#FFD600]/10 md:grid-cols-3">
        {[
          { label: "Open Reports",    value: "7" },
          { label: "Games Today",     value: games.length.toString() },
          { label: "Verified Users",  value: users.filter((u) => u.verified).length.toString() }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#050505] px-6 py-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">{stat.label}</p>
            <p className="mt-2 font-mono text-5xl font-black text-[#FFD600]"
              style={{ textShadow: "0 0 30px rgba(255,214,0,0.4)" }}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* report queue */}
      <div className="border border-[#FFD600]/12 bg-white/[0.02] p-5">
        <p className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Report Queue</p>
        <div className="space-y-3">
          {games.slice(0, 3).map((game) => (
            <div key={game.gameId}
              className="flex flex-col justify-between gap-4 border border-[#FFD600]/8 bg-white/[0.02] p-4 sm:flex-row sm:items-center
                hover:border-[#FFD600]/20 transition-all">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  {game.sport} · {game.locationName}
                </p>
                <p className="mt-1 font-mono text-[10px] text-white/30">Flagged for duplicate location or incomplete equipment note.</p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 border border-[#FFD600]/25 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFD600]/60
                  hover:border-[#FFD600]/50 hover:text-[#FFD600] transition-all">
                  <ShieldAlert className="h-3 w-3" /> Review
                </button>
                <button className="flex items-center gap-1.5 border border-red-500/25 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-red-500/60
                  hover:border-red-500/50 hover:text-red-400 transition-all">
                  <Trash2 className="h-3 w-3" /> Remove
                </button>
                <button className="flex items-center gap-1.5 border border-white/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white/30
                  hover:border-white/25 hover:text-white/60 transition-all">
                  <Ban className="h-3 w-3" /> Ban
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
