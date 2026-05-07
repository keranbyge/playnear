"use client";

import { create } from "zustand";
import { currentUser, games } from "@/lib/dummy-data";
import { joinGame } from "@/services/games";
import type { GameSession, Sport, UserProfile } from "@/types";

type PlayNearStore = {
  user: UserProfile;
  isAuthenticated: boolean;
  authReady: boolean;
  userLat: number | null;
  userLng: number | null;
  locationStatus: "idle" | "loading" | "granted" | "denied";
  games: GameSession[];
  selectedSport: Sport | "All";
  distance: number;
  search: string;
  setUser: (user: UserProfile) => void;
  setAuthenticated: (val: boolean) => void;
  setAuthReady: (val: boolean) => void;
  setLocation: (lat: number, lng: number) => void;
  setLocationStatus: (status: "idle" | "loading" | "granted" | "denied") => void;
  setGames: (games: GameSession[]) => void;
  setSelectedSport: (sport: Sport | "All") => void;
  setDistance: (distance: number) => void;
  setSearch: (search: string) => void;
  toggleBookmark: (gameId: string) => void;
  joinGameLocally: (gameId: string) => void;
};

export const usePlayNearStore = create<PlayNearStore>((set, get) => ({
  user: currentUser,
  isAuthenticated: false,
  authReady: false,
  userLat: null,
  userLng: null,
  locationStatus: "idle",
  games,
  selectedSport: "All",
  distance: 10,
  search: "",
  setGames: (nextGames) => set({ games: nextGames }),
  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setAuthReady: (authReady) => set({ authReady }),
  setLocation: (lat, lng) => set({ userLat: lat, userLng: lng, locationStatus: "granted" }),
  setLocationStatus: (locationStatus) => set({ locationStatus }),
  setSelectedSport: (selectedSport) => set({ selectedSport }),
  setDistance: (distance) => set({ distance }),
  setSearch: (search) => set({ search }),
  toggleBookmark: (gameId) =>
    set({
      games: get().games.map((game) =>
        game.gameId === gameId ? { ...game, bookmarked: !game.bookmarked } : game
      )
    }),
  joinGameLocally: (gameId) => {
    const { games, user } = get();
    const game = games.find((g) => g.gameId === gameId);
    if (!game || game.joinedPlayers.includes(user.uid)) return;
    const updatedPlayers = [...game.joinedPlayers, user.uid];
    // broadcast through shared service (updates all subscribers)
    joinGame(gameId, updatedPlayers);
  }
}));
