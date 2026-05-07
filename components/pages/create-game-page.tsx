"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarPlus, CheckCircle, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { createGameSession } from "@/services/games";
import { usePlayNearStore } from "@/store/use-playnear-store";
import { skillLevels, sports } from "@/types";

const schema = z.object({
  sport: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  locationName: z.string().min(3),
  playersNeeded: z.coerce.number().min(1).max(30),
  skillLevel: z.string().min(1),
  equipment: z.string(),
  description: z.string().min(12)
});

type FormValues = z.infer<typeof schema>;

const inputCls = "w-full border border-[#FFD600]/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-white placeholder-white/20 focus:border-[#FFD600]/50 focus:outline-none transition-all";
const selectCls = "w-full border border-[#FFD600]/15 bg-[#050505] px-4 py-2.5 font-mono text-xs text-white/70 focus:border-[#FFD600]/50 focus:outline-none transition-all";

export function CreateGamePage() {
  const user = usePlayNearStore((s) => s.user);
  const userLat = usePlayNearStore((s) => s.userLat);
  const userLng = usePlayNearStore((s) => s.userLng);
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      sport: "Cricket", date: "", time: "",
      locationName: "", playersNeeded: 4,
      skillLevel: "Casual", equipment: "",
      description: ""
    }
  });

  async function onSubmit(values: FormValues) {
    setError(null);
    try {
      const lat = userLat ?? user.latitude;
      const lng = userLng ?? user.longitude;

      // createGameSession broadcasts to all subscribers automatically
      await createGameSession({
        hostId: user.uid, hostName: user.name, hostImage: user.profileImage,
        sport: values.sport as never, date: values.date, time: values.time,
        locationName: values.locationName, latitude: lat, longitude: lng,
        distanceKm: 0, playersNeeded: values.playersNeeded,
        equipment: values.equipment.split(",").map((i) => i.trim()).filter(Boolean),
        skillLevel: values.skillLevel as never, description: values.description,
        verifiedHost: user.verified
      });

      setSuccess(true);
      form.reset();
      setTimeout(() => router.push("/dashboard"), 1200);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to publish game.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
          <CalendarPlus className="h-3.5 w-3.5" />
          Host a Session
        </p>
        <h1 className="mt-2 font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
          Create a game<br className="sm:hidden" /> in under a minute.
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* form */}
        <div className="border border-[#FFD600]/12 bg-white/[0.02] p-6">
          <p className="mb-6 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Game Details</p>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
            <Field label="Sport">
              <select className={selectCls} {...form.register("sport")}>
                {sports.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Skill Level">
              <select className={selectCls} {...form.register("skillLevel")}>
                {skillLevels.map((l) => <option key={l}>{l}</option>)}
              </select>
            </Field>
            <Field label="Date">
              <input type="date" className={inputCls} {...form.register("date")} />
            </Field>
            <Field label="Time">
              <input type="time" className={inputCls} {...form.register("time")} />
            </Field>
            <Field label="Location">
              <input className={inputCls} {...form.register("locationName")} />
            </Field>
            <Field label="Players Needed">
              <input type="number" min={1} className={inputCls} {...form.register("playersNeeded")} />
            </Field>
            <Field label="Equipment" className="sm:col-span-2">
              <input className={inputCls} {...form.register("equipment")} />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <textarea rows={3} className={inputCls + " resize-none"} {...form.register("description")} />
            </Field>
            <button
              type="submit"
              disabled={form.formState.isSubmitting || success}
              className="sm:col-span-2 bg-[#FFD600] py-3 font-mono text-xs font-black uppercase tracking-[0.15em] text-[#050505]
                hover:bg-[#ffe033] hover:shadow-[0_0_30px_rgba(255,214,0,0.5)] transition-all duration-200 disabled:opacity-60"
            >
              {success ? (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-4 w-4" /> Game Published! Redirecting…
                </span>
              ) : form.formState.isSubmitting ? "Publishing…" : "Publish Game →"}
            </button>
            {error && (
              <p className="sm:col-span-2 border border-red-500/20 bg-red-500/5 px-4 py-2 font-mono text-[11px] text-red-400">{error}</p>
            )}
          </form>
        </div>

        {/* location placeholder */}
        <div className="border border-[#FFD600]/12 bg-white/[0.02] p-6">
          <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">// Location</p>
          <div className="flex h-48 flex-col items-center justify-center border border-[#FFD600]/10 bg-[#FFD600]/[0.02]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,214,0,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,214,0,0.05) 1px,transparent 1px)`,
              backgroundSize: "24px 24px"
            }}>
            <MapPin className="h-8 w-8 text-[#FFD600]/40" style={{ filter: "drop-shadow(0 0 8px rgba(255,214,0,0.4))" }} />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-white/25">Map Picker</p>
            <p className="mt-1 font-mono text-[10px] text-white/15 text-center px-4">Add Google Maps API key to enable location search</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={className}>
      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</span>
      {children}
    </label>
  );
}
