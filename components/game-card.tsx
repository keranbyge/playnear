"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Clock, MapPin, Star, Users } from "lucide-react";
import { formatDistance } from "@/lib/utils";
import { usePlayNearStore } from "@/store/use-playnear-store";
import { JoinModal } from "@/components/join-modal";
import type { GameSession } from "@/types";

export function GameCard({ game }: { game: GameSession }) {
  const { user, toggleBookmark } = usePlayNearStore();
  const joined = game.joinedPlayers.includes(user.uid);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.22 }}
        className="group border border-[#FFD600]/12 bg-white/[0.02]
          hover:border-[#FFD600]/40 hover:bg-[#FFD600]/[0.03] hover:shadow-[0_0_24px_rgba(255,214,0,0.08)]
          transition-all duration-300"
      >
        <div className="p-3">
          {/* row 1 — tags + bookmark */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="border border-[#FFD600]/30 bg-[#FFD600]/8 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-[#FFD600]">
                {game.sport}
              </span>
              {game.verifiedHost && (
                <span className="flex items-center gap-1 border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white/40">
                  <Star className="h-2 w-2" />
                  Verified
                </span>
              )}
            </div>
            <button
              aria-label="Bookmark"
              onClick={() => toggleBookmark(game.gameId)}
              className="text-white/25 hover:text-[#FFD600] transition-colors"
            >
              <Bookmark className={game.bookmarked ? "h-3.5 w-3.5 fill-[#FFD600] text-[#FFD600]" : "h-3.5 w-3.5"} />
            </button>
          </div>

          {/* row 2 — title */}
          <Link
            href={`/games/${game.gameId}`}
            className="mt-2 block font-mono text-sm font-bold uppercase tracking-tight text-white hover:text-[#FFD600] transition-colors leading-snug"
          >
            {game.locationName}
          </Link>

          {/* row 3 — meta */}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1 font-mono text-[10px] text-white/30">
              <Clock className="h-3 w-3 text-[#FFD600]/50 flex-shrink-0" />
              {game.time}
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] text-white/30">
              <MapPin className="h-3 w-3 text-[#FFD600]/50 flex-shrink-0" />
              {formatDistance(game.distanceKm)}
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] text-white/30">
              <Users className="h-3 w-3 text-[#FFD600]/50 flex-shrink-0" />
              {game.joinedPlayers.length}/{game.playersNeeded} slots
            </span>
          </div>

          {/* row 4 — skill + join */}
          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#FFD600]/8 pt-2.5">
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/20">
              {game.skillLevel}
            </span>
            <button
              onClick={() => setShowModal(true)}
              className={`px-4 py-1.5 font-mono text-[9px] font-black uppercase tracking-[0.15em] transition-all duration-200
                ${joined
                  ? "border border-[#FFD600]/30 text-[#FFD600]/60 hover:border-[#FFD600]/50"
                  : "bg-[#FFD600] text-[#050505] hover:bg-[#ffe033] hover:shadow-[0_0_14px_rgba(255,214,0,0.4)]"
                }`}
            >
              {joined ? "Joined ✓" : "Join →"}
            </button>
          </div>
        </div>
      </motion.div>

      {showModal && <JoinModal game={game} onClose={() => setShowModal(false)} />}
    </>
  );
}
