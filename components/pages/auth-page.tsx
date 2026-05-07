"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { isFirebaseConfigured } from "@/firebase/config";
import { loginWithEmail, signupWithEmail } from "@/services/auth";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<z.infer<typeof authSchema>>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: "", password: "" }
  });

  async function onSubmit(values: z.infer<typeof authSchema>) {
    setError(null);
    if (!isFirebaseConfigured) { router.push("/dashboard"); return; }
    try {
      if (mode === "login") await loginWithEmail(values.email, values.password);
      else await signupWithEmail(values.email, values.password);
      router.push("/dashboard");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Authentication failed.");
    }
  }

  return (
    <div className="relative min-h-screen bg-[#050505] font-mono">
      {/* grid bg */}
      <div className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,214,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,214,0,0.04) 1px,transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />
      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/5 blur-[120px]" />

      <div className="relative flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">

          {/* logo */}
          <Link href="/" className="mb-10 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center bg-[#FFD600]">
              <MapPin className="h-4 w-4 text-[#050505]" />
            </div>
            <span className="font-mono text-sm font-bold uppercase tracking-[0.15em] text-white">PlayNear</span>
          </Link>

          {/* card */}
          <div className="border border-[#FFD600]/15 bg-white/[0.02] p-8 backdrop-blur-sm">
            {/* header */}
            <div className="mb-8">
              <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#FFD600]">
                // {mode === "login" ? "Access Terminal" : "New Player"}
              </p>
              <h1 className="font-mono text-3xl font-black uppercase tracking-tight text-white">
                {mode === "login" ? "Welcome Back." : "Create Account."}
              </h1>
              <p className="mt-2 font-mono text-[11px] text-white/30">
                {isFirebaseConfigured ? "Firebase auth active." : "Demo mode — no credentials needed."}
              </p>
            </div>

            {/* form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Email</label>
                <input
                  type="email"
                  placeholder="player@playnear.app"
                  {...form.register("email")}
                  className="w-full border border-[#FFD600]/15 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder-white/20
                    focus:border-[#FFD600]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(255,214,0,0.1)] transition-all"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  {...form.register("password")}
                  className="w-full border border-[#FFD600]/15 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder-white/20
                    focus:border-[#FFD600]/50 focus:outline-none focus:shadow-[0_0_15px_rgba(255,214,0,0.1)] transition-all"
                />
              </div>

              {error && (
                <p className="border border-red-500/20 bg-red-500/5 px-4 py-2 font-mono text-[11px] text-red-400">{error}</p>
              )}

              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full bg-[#FFD600] py-3 font-mono text-xs font-black uppercase tracking-[0.15em] text-[#050505]
                  hover:bg-[#ffe033] hover:shadow-[0_0_30px_rgba(255,214,0,0.5)] transition-all duration-200 disabled:opacity-60"
              >
                {form.formState.isSubmitting ? "Please wait…" : mode === "login" ? "Login →" : "Create Account →"}
              </button>
            </form>

            {/* footer links */}
            <div className="mt-6 flex justify-between">
              <Link href="/auth/forgot-password" className="font-mono text-[11px] text-white/25 hover:text-[#FFD600] transition-colors">
                Forgot password?
              </Link>
              <Link href={mode === "login" ? "/auth/signup" : "/auth"} className="font-mono text-[11px] text-white/25 hover:text-[#FFD600] transition-colors">
                {mode === "login" ? "Create account →" : "Login instead →"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
