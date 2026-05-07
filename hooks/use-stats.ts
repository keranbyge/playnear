"use client";

import { useEffect, useState } from "react";
import { subscribeStats, type AppStats } from "@/services/stats";

export function useStats() {
  const [stats, setStats] = useState<AppStats | null>(null);

  useEffect(() => {
    const unsub = subscribeStats(setStats);
    return unsub;
  }, []);

  return stats;
}
