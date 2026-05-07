"use client";

import { Search } from "lucide-react";
import { sports } from "@/types";
import { usePlayNearStore } from "@/store/use-playnear-store";

export function Filters() {
  const { selectedSport, setSelectedSport, distance, setDistance, search, setSearch } = usePlayNearStore();

  return (
    <div className="border border-[#FFD600]/12 bg-white/[0.02] p-4 backdrop-blur-sm">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#FFD600]/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sport, area, host…"
            className="w-full border border-[#FFD600]/15 bg-white/[0.03] py-2.5 pl-9 pr-4 font-mono text-xs text-white placeholder-white/20
              focus:border-[#FFD600]/50 focus:outline-none transition-all"
          />
        </label>

        <select
          value={selectedSport}
          onChange={(e) => setSelectedSport(e.target.value as typeof selectedSport)}
          className="border border-[#FFD600]/15 bg-[#050505] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white/60
            focus:border-[#FFD600]/50 focus:outline-none transition-all"
        >
          <option value="All">All Sports</option>
          {sports.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <label className="flex min-w-52 items-center gap-3 border border-[#FFD600]/15 bg-white/[0.03] px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFD600]">{distance}km</span>
          <input
            aria-label="Distance"
            type="range" min="1" max="25"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="w-full accent-[#FFD600]"
          />
        </label>
      </div>
    </div>
  );
}
