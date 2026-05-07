"use client";

import { Camera, LocateFixed } from "lucide-react";
import { skillLevels, sports } from "@/types";

const inputCls = "w-full border border-[#FFD600]/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-white placeholder-white/20 focus:border-[#FFD600]/50 focus:outline-none transition-all";

export function OnboardingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Setup</p>
        <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">Set Up Your Player Card.</h1>
        <p className="mt-3 font-mono text-[11px] text-white/35">Choose sports, skill level, a short bio, and allow location access.</p>
      </div>

      <div className="border border-[#FFD600]/12 bg-white/[0.02] p-6">
        <div className="grid gap-6 md:grid-cols-[220px_1fr]">
          {/* avatar */}
          <div className="flex flex-col items-center gap-4 border border-[#FFD600]/10 bg-white/[0.02] p-6">
            <div className="flex h-24 w-24 items-center justify-center border border-[#FFD600]/20 bg-[#FFD600]/5">
              <Camera className="h-8 w-8 text-[#FFD600]/40" />
            </div>
            <button className="w-full border border-[#FFD600]/25 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFD600]/60
              hover:border-[#FFD600]/50 hover:text-[#FFD600] transition-all">
              Upload Photo
            </button>
          </div>

          {/* fields */}
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Display Name</label>
              <input className={inputCls} defaultValue="Aarav Mehta" />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Bio</label>
              <textarea rows={2} className={inputCls + " resize-none"} defaultValue="Weekend cricketer, chess player, and reliable doubles partner." />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Skill Level</label>
              <select className="w-full border border-[#FFD600]/15 bg-[#050505] px-4 py-2.5 font-mono text-xs text-white/70 focus:border-[#FFD600]/50 focus:outline-none transition-all">
                {skillLevels.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Sports</label>
              <div className="flex flex-wrap gap-2">
                {sports.map((sport, i) => (
                  <span key={sport}
                    className={`cursor-pointer border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition-all
                      ${i < 3
                        ? "border-[#FFD600]/40 bg-[#FFD600]/10 text-[#FFD600]"
                        : "border-white/10 bg-white/[0.02] text-white/30 hover:border-[#FFD600]/25 hover:text-[#FFD600]/60"
                      }`}>
                    {sport}
                  </span>
                ))}
              </div>
            </div>
            <button className="flex w-full items-center justify-center gap-2 border border-[#FFD600]/25 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFD600]/70
              hover:border-[#FFD600]/50 hover:text-[#FFD600] transition-all">
              <LocateFixed className="h-3.5 w-3.5" /> Allow Location Access
            </button>
            <button className="w-full bg-[#FFD600] py-3 font-mono text-xs font-black uppercase tracking-[0.15em] text-[#050505]
              hover:bg-[#ffe033] hover:shadow-[0_0_30px_rgba(255,214,0,0.5)] transition-all duration-200">
              Finish Onboarding →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
