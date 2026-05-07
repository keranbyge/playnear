import { addDoc, collection, onSnapshot, orderBy, query, where, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase/config";
import type { JoinRequest } from "@/types";

// in-memory store
let memRequests: JoinRequest[] = [];
const listeners = new Map<string, Set<(reqs: JoinRequest[]) => void>>();

function notifyGame(gameId: string) {
  const set = listeners.get(gameId);
  if (set) set.forEach((fn) => fn(memRequests.filter((r) => r.gameId === gameId)));
}

export function subscribeJoinRequests(gameId: string, onNext: (reqs: JoinRequest[]) => void) {
  if (db) {
    const q = query(collection(db, "join_requests"), where("gameId", "==", gameId), orderBy("createdAt", "asc"));
    return onSnapshot(q, (snap) => onNext(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as JoinRequest)));
  }
  if (!listeners.has(gameId)) listeners.set(gameId, new Set());
  listeners.get(gameId)!.add(onNext);
  onNext(memRequests.filter((r) => r.gameId === gameId));
  return () => listeners.get(gameId)?.delete(onNext);
}

export async function sendJoinRequest(input: Omit<JoinRequest, "id" | "createdAt" | "status">): Promise<string> {
  if (db) {
    const ref = await addDoc(collection(db, "join_requests"), { ...input, status: "pending", createdAt: serverTimestamp() });
    return ref.id;
  }
  const req: JoinRequest = { ...input, id: `jr-${Date.now()}`, status: "pending", createdAt: new Date().toISOString() };
  memRequests = [...memRequests, req];
  notifyGame(input.gameId);
  return req.id;
}
