"use client";

import { MapPreview } from "@/components/map-preview";
import { GameCard } from "@/components/game-card";
import { useNearbyGames } from "@/hooks/use-nearby-games";

export function MapPage() {
  const games = useNearbyGames();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Live Map</p>
        <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">Active Games Near You.</h1>
        <p className="mt-3 max-w-xl font-mono text-[11px] leading-relaxed text-white/35">
          Custom markers ready for Google Maps or Mapbox. Fallback map keeps the app useful before keys exist.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <MapPreview games={games} className="min-h-[580px]" />
        <div className="space-y-3">
          {games.map((game) => <GameCard key={game.gameId} game={game} />)}
        </div>
      </div>
    </div>
  );
}
