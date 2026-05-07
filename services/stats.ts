import {
  collection,
  onSnapshot,
  query
} from "firebase/firestore";
import { db } from "@/firebase/config";
import { memoryStatsListeners, getMemoryStats } from "@/services/memory-stats";

export type AppStats = {
  activePlayers: number;
  gamesHosted: number;
  citiesConnected: number;
  avgFillMinutes: number | null; // null = not enough data yet
};

export function subscribeStats(onNext: (stats: AppStats) => void): () => void {
  if (db) {
    // ── Firebase path ──
    // Count documents in each collection in real-time
    let users = 0;
    let games = 0;
    const cities = new Set<string>();
    const fillTimes: number[] = [];

    function emit() {
      onNext({
        activePlayers: users,
        gamesHosted: games,
        citiesConnected: cities.size,
        avgFillMinutes: fillTimes.length
          ? Math.round(fillTimes.reduce((a, b) => a + b, 0) / fillTimes.length)
          : null
      });
    }

    const unsubUsers = onSnapshot(query(collection(db, "users")), (snap) => {
      users = snap.size;
      snap.docs.forEach((d) => {
        const city = d.data().city as string | undefined;
        if (city) cities.add(city.toLowerCase().trim());
      });
      emit();
    });

    const unsubGames = onSnapshot(query(collection(db, "games")), (snap) => {
      games = snap.size;
      fillTimes.length = 0;
      snap.docs.forEach((d) => {
        const data = d.data();
        if (typeof data.fillMinutes === "number") fillTimes.push(data.fillMinutes);
      });
      emit();
    });

    return () => {
      unsubUsers();
      unsubGames();
    };
  }

  // ── In-memory path ──
  memoryStatsListeners.add(onNext);
  onNext(getMemoryStats());
  return () => memoryStatsListeners.delete(onNext);
}
