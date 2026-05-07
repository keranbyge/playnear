import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, where } from "firebase/firestore";
import { db } from "@/firebase/config";
import type { ChatMessage } from "@/types";

// in-memory store keyed by gameId
let memMessages: ChatMessage[] = [];
const listeners = new Map<string, Set<(msgs: ChatMessage[]) => void>>();

function notifyGame(gameId: string) {
  const set = listeners.get(gameId);
  if (set) set.forEach((fn) => fn(memMessages.filter((m) => m.gameId === gameId)));
}

export function subscribeGameMessages(gameId: string, onNext: (msgs: ChatMessage[]) => void) {
  if (db) {
    const q = query(collection(db, "messages"), where("gameId", "==", gameId), orderBy("timestamp", "asc"));
    return onSnapshot(q, (snap) => onNext(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as ChatMessage)));
  }
  if (!listeners.has(gameId)) listeners.set(gameId, new Set());
  listeners.get(gameId)!.add(onNext);
  onNext(memMessages.filter((m) => m.gameId === gameId));
  return () => listeners.get(gameId)?.delete(onNext);
}

export async function sendGameMessage(input: Omit<ChatMessage, "id" | "timestamp">) {
  if (db) {
    await addDoc(collection(db, "messages"), { ...input, timestamp: serverTimestamp() });
    return;
  }
  const msg: ChatMessage = { ...input, id: `msg-${Date.now()}`, timestamp: new Date().toISOString() };
  memMessages = [...memMessages, msg];
  notifyGame(input.gameId);
}
