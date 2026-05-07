"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { ThemeProvider } from "next-themes";
import { auth, isFirebaseConfigured } from "@/firebase/config";
import { usePlayNearStore } from "@/store/use-playnear-store";
import { currentUser } from "@/lib/dummy-data";
import { updateMemoryStats, getMemoryStats } from "@/services/memory-stats";

function AuthSync() {
  const setUser = usePlayNearStore((s) => s.setUser);
  const setAuthenticated = usePlayNearStore((s) => s.setAuthenticated);
  const setAuthReady = usePlayNearStore((s) => s.setAuthReady);

  useEffect(() => {
    // Always mark auth as ready — if Firebase isn't configured, guest mode is the default
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return;
    }

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          ...currentUser,
          uid: firebaseUser.uid,
          name: firebaseUser.displayName ?? currentUser.name,
          email: firebaseUser.email ?? currentUser.email,
          profileImage: firebaseUser.photoURL ?? currentUser.profileImage
        });
        setAuthenticated(true);
        const prev = getMemoryStats();
        updateMemoryStats({ activePlayers: prev.activePlayers + 1 });
      } else {
        setUser(currentUser);
        setAuthenticated(false);
      }
      setAuthReady(true);
    });

    return () => unsub();
  }, [setUser, setAuthenticated, setAuthReady]);

  return null;
}

function LocationSync() {
  const setLocation = usePlayNearStore((s) => s.setLocation);
  const setLocationStatus = usePlayNearStore((s) => s.setLocationStatus);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("denied");
      return;
    }
    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation(pos.coords.latitude, pos.coords.longitude),
      () => setLocationStatus("denied"),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [setLocation, setLocationStatus]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AuthSync />
      <LocationSync />
      {children}
    </ThemeProvider>
  );
}
