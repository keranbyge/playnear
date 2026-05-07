"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { MapPin, Navigation, Send, Share2, Users } from "lucide-react";
import { motion } from "framer-motion";
import { MapPreview } from "@/components/map-preview";
import { JoinModal } from "@/components/join-modal";
import { games as fallbackGames } from "@/lib/dummy-data";
import { subscribeGameMessages, sendGameMessage } from "@/services/messages";
import { usePlayNearStore } from "@/store/use-playnear-store";
import type { ChatMessage } from "@/types";

export function GameDetailsPage({ gameId }: { gameId: string }) {
  const { games, user } = usePlayNearStore();
  const game = games.find((g) => g.gameId === gameId) ?? fallbackGames[0];
  const joined = game?.joinedPlayers.includes(user.uid) ?? false;

  const [showModal, setShowModal] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => subscribeGameMessages(game.gameId, (msgs) => {
    setMessages(msgs);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }), [game.gameId]);

  async function submitMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !joined) return;
    const msg = { gameId: game.gameId, senderId: user.uid, senderName: user.name.split(" ")[0], text };
    setText("");
    await sendGameMessage(msg);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

        {/* ── LEFT ── */}
        <div className="space-y-5">
          {/* hero card */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="border border-[#FFD600]/15 bg-white/[0.02] overflow-hidden">
            <div className="p-6"
              style={{ background: "linear-gradient(135deg, rgba(255,214,0,0.1) 0%, rgba(255,214,0,0.02) 60%, transparent 100%)" }}>
              <span className="border border-[#FFD600]/30 bg-[#FFD600]/8 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FFD600]">
                {game.sport}
              </span>
              <h1 className="mt-4 font-mono text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                {game.description}
              </h1>
              <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-white/40">
                <MapPin className="h-3.5 w-3.5 text-[#FFD600]/60" />
                {game.locationName}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px border-t border-[#FFD600]/10 bg-[#FFD600]/10 sm:grid-cols-4">
              {[
                ["Time",       `${game.date} · ${game.time}`],
                ["Distance",   `${game.distanceKm} km`],
                ["Skill",      game.skillLevel],
                ["Slots",      `${game.joinedPlayers.length}/${game.playersNeeded}`]
              ].map(([label, value]) => (
                <div key={label} className="bg-[#050505] px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">{label}</p>
                  <p className="mt-1 font-mono text-xs font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <MapPreview games={[game]} />

          {/* joined players */}
          <div className="border border-[#FFD600]/12 bg-white/[0.02] p-5">
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
              // Joined Players
            </p>
            {game.joinedPlayers.length === 0 ? (
              <p className="font-mono text-[11px] text-white/25">No players yet — be the first to join.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {game.joinedPlayers.map((uid) => (
                  <span key={uid} className="border border-[#FFD600]/15 bg-[#FFD600]/5 px-3 py-1 font-mono text-[10px] text-[#FFD600]/70">
                    Player {uid.slice(0, 6)}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <aside className="space-y-5">
          {/* host + actions */}
          <div className="border border-[#FFD600]/12 bg-white/[0.02] p-5">
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Host</p>
            <div>
              <p className="font-mono text-sm font-black uppercase tracking-wider text-white">{game.hostName}</p>
              <p className="mt-0.5 font-mono text-[10px] text-white/30">Game host</p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowModal(true)}
                className={`flex items-center justify-center gap-2 py-2.5 font-mono text-[10px] font-black uppercase tracking-[0.15em] transition-all
                  ${joined
                    ? "border border-[#FFD600]/30 text-[#FFD600]/50"
                    : "bg-[#FFD600] text-[#050505] hover:bg-[#ffe033] hover:shadow-[0_0_20px_rgba(255,214,0,0.4)]"
                  }`}
              >
                <Users className="h-3.5 w-3.5" />
                {joined ? "Joined ✓" : "Join"}
              </button>
              <button className="flex items-center justify-center gap-2 border border-[#FFD600]/25 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFD600]/70
                hover:border-[#FFD600]/50 hover:text-[#FFD600] transition-all">
                <Share2 className="h-3.5 w-3.5" /> Share
              </button>
              <button className="col-span-2 flex items-center justify-center gap-2 border border-[#FFD600]/25 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFD600]/70
                hover:border-[#FFD600]/50 hover:text-[#FFD600] transition-all">
                <Navigation className="h-3.5 w-3.5" /> Navigate to Location
              </button>
            </div>
          </div>

          {/* chat */}
          <div className="border border-[#FFD600]/12 bg-white/[0.02] p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Game Chat</p>
              {joined && (
                <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#FFD600]/50">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFD600]" />
                  Live
                </span>
              )}
            </div>

            <div className="h-64 space-y-2 overflow-y-auto border border-[#FFD600]/8 bg-black/20 p-3">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                  <Send className="h-5 w-5 text-[#FFD600]/15" />
                  <p className="font-mono text-[9px] uppercase tracking-widest text-white/15">
                    Start coordinating with your team.
                  </p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isMe = msg.senderId === user.uid;
                  return (
                    <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                      <div className={`max-w-[85%] border px-2.5 py-2
                        ${isMe ? "border-[#FFD600]/25 bg-[#FFD600]/8" : "border-white/8 bg-white/[0.03]"}`}>
                        {!isMe && (
                          <p className="mb-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFD600]">
                            {msg.senderName}
                          </p>
                        )}
                        <p className="font-mono text-[11px] text-white/70">{msg.text}</p>
                      </div>
                      <span className="mt-0.5 font-mono text-[9px] text-white/20">
                        {format(new Date(msg.timestamp), "p")}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={chatEndRef} />
            </div>

            {!joined && (
              <p className="mt-2 font-mono text-[9px] text-white/20 text-center">
                Join the game to access team chat.
              </p>
            )}

            <form onSubmit={submitMessage} className="mt-3 flex gap-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={joined ? "Message the team…" : "Join to chat"}
                disabled={!joined}
                className="flex-1 border border-[#FFD600]/15 bg-white/[0.03] px-3 py-2 font-mono text-xs text-white placeholder-white/20
                  focus:border-[#FFD600]/50 focus:outline-none transition-all disabled:opacity-40"
              />
              <button type="submit" disabled={!joined || !text.trim()}
                className="flex h-9 w-9 items-center justify-center bg-[#FFD600] text-[#050505]
                  hover:bg-[#ffe033] hover:shadow-[0_0_14px_rgba(255,214,0,0.4)] transition-all disabled:opacity-40">
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </aside>
      </div>

      {showModal && <JoinModal game={game} onClose={() => setShowModal(false)} />}
    </div>
  );
}
