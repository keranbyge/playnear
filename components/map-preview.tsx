import { MapPin } from "lucide-react";
import type { GameSession } from "@/types";

export function MapPreview({ games, className = "" }: { games: GameSession[]; className?: string }) {
  return (
    <div className={`relative min-h-80 overflow-hidden rounded-3xl border bg-muted ${className}`}>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,184,166,.13)_1px,transparent_1px),linear-gradient(rgba(59,130,246,.12)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
      {games.map((game, index) => (
        <div
          key={game.gameId}
          className="absolute rounded-2xl border bg-card/90 p-3 shadow-soft backdrop-blur"
          style={{
            left: `${18 + (index * 21) % 62}%`,
            top: `${18 + (index * 17) % 56}%`
          }}
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <MapPin className="h-4 w-4" />
            </span>
            {game.sport}
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-4 right-4 rounded-2xl border bg-background/80 p-4 backdrop-blur">
        <p className="text-sm font-bold">Live game map</p>
        <p className="text-sm text-muted-foreground">Google Maps or Mapbox token enables real map tiles.</p>
      </div>
    </div>
  );
}
