"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { useForm } from "react-hook-form";
import { resetPassword } from "@/services/auth";

export function ForgotPasswordPage() {
  const form = useForm<{ email: string }>({ defaultValues: { email: "" } });
  return (
    <div className="relative min-h-screen bg-[#050505] font-mono">
      <div className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,214,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,214,0,0.04) 1px,transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/5 blur-[100px]" />

      <div className="relative flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center bg-[#FFD600]">
              <MapPin className="h-4 w-4 text-[#050505]" />
            </div>
            <span className="font-mono text-sm font-bold uppercase tracking-[0.15em] text-white">PlayNear</span>
          </Link>

          <div className="border border-[#FFD600]/15 bg-white/[0.02] p-8 backdrop-blur-sm">
            <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#FFD600]">// Recovery</p>
            <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-white">Reset Password.</h1>
            <p className="mt-2 font-mono text-[11px] text-white/30">Enter your email and we'll send a reset link.</p>

            <form onSubmit={form.handleSubmit((v) => resetPassword(v.email))} className="mt-8 space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Email</label>
                <input
                  type="email"
                  {...form.register("email")}
                  placeholder="player@playnear.app"
                  className="w-full border border-[#FFD600]/15 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder-white/20
                    focus:border-[#FFD600]/50 focus:outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#FFD600] py-3 font-mono text-xs font-black uppercase tracking-[0.15em] text-[#050505]
                  hover:bg-[#ffe033] hover:shadow-[0_0_30px_rgba(255,214,0,0.5)] transition-all duration-200"
              >
                Send Reset Link →
              </button>
            </form>

            <Link href="/auth" className="mt-6 block font-mono text-[11px] text-white/25 hover:text-[#FFD600] transition-colors">
              ← Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
