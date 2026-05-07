import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { db } from "@/firebase/config";
import { games as dummyGames } from "@/lib/dummy-data";
import { updateMemoryStats, getMemoryStats } from "@/services/memory-stats";
import type { GameSession } from "@/types";

/* ── shared in-memory store (used when Firebase is not configured) ──
   Module-level so it persists across component mounts/unmounts and
   is shared between all hook instances in the same browser tab.
   For cross-tab / cross-account real-time, Firebase Firestore is used.
*/
let memoryGames: GameSession[] = [...dummyGames];
const listeners = new Set<(games: GameSession[]) => void>();

function notifyAll() {
  listeners.forEach((fn) => fn([...memoryGames]));
}

/* ── subscribe ── */
export function subscribeNearbyGames(onNext: (games: GameSession[]) => void) {
  if (db) {
    // Firebase path — real-time across all users/accounts
    const q = query(collection(db, "games"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snap) => {
      onNext(snap.docs.map((d) => ({ gameId: d.id, ...d.data() }) as GameSession));
    });
  }

  // In-memory path — real-time within the same browser tab
  listeners.add(onNext);
  onNext([...memoryGames]); // emit current state immediately
  return () => listeners.delete(onNext);
}

/* ── create ── */
export async function createGameSession(
  input: Omit<GameSession, "gameId" | "createdAt" | "joinedPlayers">
): Promise<string> {
  if (db) {
    const ref = await addDoc(collection(db, "games"), {
      ...input,
      joinedPlayers: [],
      createdAt: serverTimestamp()
    });
    return ref.id;
  }

  // In-memory: add and broadcast to all subscribers
  const newGame: GameSession = {
    ...input,
    gameId: `local-${Date.now()}`,
    joinedPlayers: [],
    createdAt: new Date().toISOString()
  };
  memoryGames = [newGame, ...memoryGames];
  notifyAll();

  // update stats
  const prev = getMemoryStats();
  updateMemoryStats({ gamesHosted: prev.gamesHosted + 1 });

  return newGame.gameId;
}

/* ── join ── */
export async function joinGame(gameId: string, joinedPlayers: string[]) {
  if (db) {
    await updateDoc(doc(db, "games", gameId), { joinedPlayers });
    return;
  }

  // In-memory: update and broadcast
  memoryGames = memoryGames.map((g) =>
    g.gameId === gameId ? { ...g, joinedPlayers } : g
  );
  notifyAll();
}
