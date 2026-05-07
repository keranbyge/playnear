import type { AppStats } from "@/services/stats";

// Shared module-level state — updates whenever games.ts mutates memoryGames
let stats: AppStats = {
  activePlayers: 0,
  gamesHosted: 0,
  citiesConnected: 0,
  avgFillMinutes: null
};

export const memoryStatsListeners = new Set<(s: AppStats) => void>();

export function getMemoryStats(): AppStats {
  return { ...stats };
}

export function updateMemoryStats(patch: Partial<AppStats>) {
  stats = { ...stats, ...patch };
  memoryStatsListeners.forEach((fn) => fn({ ...stats }));
}
