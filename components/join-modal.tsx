"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { CheckCircle, Send, X } from "lucide-react";
import { sendJoinRequest } from "@/services/join-requests";
import { subscribeGameMessages, sendGameMessage } from "@/services/messages";
import { usePlayNearStore } from "@/store/use-playnear-store";
import { usePlayNearStore as useStore } from "@/store/use-playnear-store";
import type { ChatMessage, GameSession } from "@/types";

const inputCls =
  "w-full border border-[#FFD600]/15 bg-white/[0.03] px-3 py-2.5 font-mono text-xs text-white placeholder-white/20 focus:border-[#FFD600]/50 focus:outline-none transition-all";
const selectCls =
  "w-full border border-[#FFD600]/15 bg-[#050505] px-3 py-2.5 font-mono text-xs text-white/70 focus:border-[#FFD600]/50 focus:outline-none transition-all";
const labelCls = "mb-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-white/35";

type Step = "form" | "chat";

interface Props {
  game: GameSession;
  onClose: () => void;
}

export function JoinModal({ game, onClose }: Props) {
  const user = usePlayNearStore((s) => s.user);
  const joinGameLocally = useStore((s) => s.joinGameLocally);
  const alreadyJoined = game.joinedPlayers.includes(user.uid);

  const [step, setStep] = useState<Step>(alreadyJoined ? "chat" : "form");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: user.name,
    age: "",
    skillLevel: "Intermediate",
    role: "",
    phone: "",
    message: "Hi, I'm nearby and interested in joining!"
  });

  // chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step !== "chat") return;
    return subscribeGameMessages(game.gameId, (msgs) => {
      setMessages(msgs);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    });
  }, [step, game.gameId]);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.age.trim()) return;
    setSubmitting(true);
    try {
      await sendJoinRequest({
        gameId: game.gameId,
        playerId: user.uid,
        playerName: form.name,
        age: form.age,
        skillLevel: form.skillLevel,
        role: form.role,
        phone: form.phone,
        message: form.message
      });
      joinGameLocally(game.gameId);
      setStep("chat");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    const msg = { gameId: game.gameId, senderId: user.uid, senderName: user.name.split(" ")[0], text };
    setText("");
    await sendGameMessage(msg);
  }

  return (
    <AnimatePresence>
      {/* backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
      />

      {/* panel */}
      <motion.div
        key="panel"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-4 bottom-0 top-16 z-50 mx-auto flex max-w-lg flex-col border border-[#FFD600]/20 bg-[#050505] shadow-[0_0_80px_rgba(255,214,0,0.1)] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-12 sm:bottom-auto sm:h-auto sm:max-h-[88vh]"
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-[#FFD600]/10 px-5 py-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#FFD600]">
              {step === "form" ? "// Join Request" : "// Game Chat"}
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold uppercase tracking-tight text-white">
              {game.sport} · {game.locationName}
            </p>
          </div>
          <button onClick={onClose} className="text-white/30 hover:text-white transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* step tabs */}
        <div className="flex border-b border-[#FFD600]/10">
          {(["form", "chat"] as Step[]).map((s) => (
            <button
              key={s}
              onClick={() => alreadyJoined || s === "chat" ? setStep(s) : undefined}
              className={`flex-1 py-2.5 font-mono text-[9px] uppercase tracking-[0.2em] transition-colors
                ${step === s ? "border-b-2 border-[#FFD600] text-[#FFD600]" : "text-white/25 hover:text-white/50"}`}
            >
              {s === "form" ? "1. Player Details" : "2. Team Chat"}
            </button>
          ))}
        </div>

        {/* ── STEP 1: FORM ── */}
        {step === "form" && (
          <form onSubmit={handleJoin} className="flex flex-col gap-0 overflow-y-auto">
            <div className="space-y-3 p-5">
              {alreadyJoined && (
                <div className="flex items-center gap-2 border border-[#FFD600]/20 bg-[#FFD600]/5 px-3 py-2">
                  <CheckCircle className="h-3.5 w-3.5 text-[#FFD600]" />
                  <span className="font-mono text-[10px] text-[#FFD600]">You have already joined this game.</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Full Name *</label>
                  <input required className={inputCls} value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                </div>
                <div>
                  <label className={labelCls}>Age *</label>
                  <input required type="number" min="10" max="80" className={inputCls} value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="e.g. 24" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Skill Level</label>
                  <select className={selectCls} value={form.skillLevel}
                    onChange={(e) => setForm({ ...form, skillLevel: e.target.value })}>
                    {["Beginner", "Casual", "Intermediate", "Competitive", "Pro"].map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Role / Position</label>
                  <input className={inputCls} value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Batsman" />
                </div>
              </div>

              <div>
                <label className={labelCls}>Phone (optional)</label>
                <input type="tel" className={inputCls} value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
              </div>

              <div>
                <label className={labelCls}>Intro Message</label>
                <textarea rows={3} className={inputCls + " resize-none"} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
            </div>

            <div className="border-t border-[#FFD600]/10 p-5">
              <button
                type="submit"
                disabled={submitting || alreadyJoined}
                className="w-full bg-[#FFD600] py-3 font-mono text-xs font-black uppercase tracking-[0.15em] text-[#050505]
                  hover:bg-[#ffe033] hover:shadow-[0_0_25px_rgba(255,214,0,0.5)] transition-all disabled:opacity-50"
              >
                {submitting ? "Sending Request…" : alreadyJoined ? "Already Joined ✓" : "Send Join Request →"}
              </button>
            </div>
          </form>
        )}

        {/* ── STEP 2: CHAT ── */}
        {step === "chat" && (
          <div className="flex flex-1 flex-col overflow-hidden">
            {!alreadyJoined && (
              <div className="border-b border-[#FFD600]/10 bg-[#FFD600]/5 px-5 py-2.5">
                <p className="font-mono text-[10px] text-[#FFD600]/70">
                  Join the game first to participate in chat.
                </p>
              </div>
            )}

            {/* messages */}
            <div className="flex-1 space-y-2 overflow-y-auto p-4">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#FFD600]/15 bg-[#FFD600]/5">
                    <Send className="h-4 w-4 text-[#FFD600]/30" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/20">
                    Start coordinating with your team.
                  </p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isMe = msg.senderId === user.uid;
                  return (
                    <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                      <div className={`max-w-[80%] border px-3 py-2
                        ${isMe
                          ? "border-[#FFD600]/30 bg-[#FFD600]/8"
                          : "border-white/8 bg-white/[0.03]"
                        }`}>
                        {!isMe && (
                          <p className="mb-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFD600]">
                            {msg.senderName}
                          </p>
                        )}
                        <p className="font-mono text-[11px] leading-relaxed text-white/80">{msg.text}</p>
                      </div>
                      <span className="mt-0.5 font-mono text-[9px] text-white/20">
                        {format(new Date(msg.timestamp), "p")}
                      </span>
                    </div>
                  );
                })
              )}
              {typing && (
                <p className="font-mono text-[9px] text-[#FFD600]/40">Someone is typing…</p>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* input */}
            <form
              onSubmit={handleSend}
              className="flex gap-2 border-t border-[#FFD600]/10 p-4"
            >
              <input
                value={text}
                onChange={(e) => { setText(e.target.value); setTyping(true); setTimeout(() => setTyping(false), 1500); }}
                placeholder={alreadyJoined ? "Message the team…" : "Join the game to chat"}
                disabled={!alreadyJoined}
                className="flex-1 border border-[#FFD600]/15 bg-white/[0.03] px-3 py-2 font-mono text-xs text-white placeholder-white/20
                  focus:border-[#FFD600]/50 focus:outline-none transition-all disabled:opacity-40"
              />
              <button
                type="submit"
                disabled={!alreadyJoined || !text.trim()}
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center bg-[#FFD600] text-[#050505]
                  hover:bg-[#ffe033] hover:shadow-[0_0_14px_rgba(255,214,0,0.4)] transition-all disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
