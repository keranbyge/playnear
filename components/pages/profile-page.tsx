"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CalendarDays, Star } from "lucide-react";
import { usePlayNearStore } from "@/store/use-playnear-store";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay }
});

export function ProfilePage() {
  const { user, games } = usePlayNearStore();
  const hosted = games.filter((g) => g.hostId === user.uid);
  const joined  = games.filter((g) => g.joinedPlayers.includes(user.uid));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

      {/* hero card */}
      <motion.div {...fadeUp()} className="border border-[#FFD600]/15 bg-white/[0.02] overflow-hidden">
        {/* banner */}
        <div className="h-36 w-full"
          style={{ background: "linear-gradient(135deg, rgba(255,214,0,0.12) 0%, rgba(255,214,0,0.03) 50%, transparent 100%)" }}
        />
        <div className="px-6 pb-6 -mt-14">
          <div className="ring-2 ring-[#FFD600]/30 inline-block">
            <Image src={user.profileImage} alt="" width={96} height={96} className="h-24 w-24 object-cover" />
          </div>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-white">{user.name}</h1>
              <p className="mt-2 max-w-xl font-mono text-[11px] leading-relaxed text-white/40">{user.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {user.sports.map((sport) => (
                  <span key={sport} className="border border-[#FFD600]/25 bg-[#FFD600]/8 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FFD600]">
                    {sport}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <StatBox icon={Star}        label="Rating" value={user.rating.toString()} />
              <StatBox icon={CalendarDays} label="Hosted" value={hosted.length.toString()} />
              <StatBox icon={Award}       label="Joined" value={joined.length.toString()} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* badges */}
      {user.badges && user.badges.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {user.badges.map((badge, i) => (
            <motion.div key={badge} {...fadeUp(i * 0.1)}
              className="border border-[#FFD600]/12 bg-white/[0.02] p-6 hover:border-[#FFD600]/35 hover:bg-[#FFD600]/[0.03] transition-all duration-300">
              <Award className="h-7 w-7 text-[#FFD600]" style={{ filter: "drop-shadow(0 0 8px rgba(255,214,0,0.5))" }} />
              <h2 className="mt-4 font-mono text-sm font-black uppercase tracking-wider text-white">{badge}</h2>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-white/30">Skill badge earned through reliable play history.</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatBox({ icon: Icon, label, value }: { icon: typeof Star; label: string; value: string }) {
  return (
    <div className="border border-[#FFD600]/15 bg-white/[0.02] p-4 text-center min-w-[80px]">
      <Icon className="mx-auto h-4 w-4 text-[#FFD600]/60" />
      <p className="mt-2 font-mono text-2xl font-black text-[#FFD600]">{value}</p>
      <p className="font-mono text-[10px] uppercase tracking-widest text-white/30">{label}</p>
    </div>
  );
}
