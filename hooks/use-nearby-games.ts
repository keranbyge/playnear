"use client";

import { useEffect, useMemo } from "react";
import { subscribeNearbyGames } from "@/services/games";
import { usePlayNearStore } from "@/store/use-playnear-store";
import { haversineKm } from "@/lib/utils";

export function useNearbyGames() {
  const { games, selectedSport, distance, search, setGames, userLat, userLng } = usePlayNearStore();

  useEffect(() => subscribeNearbyGames(setGames), [setGames]);

  return useMemo(() => {
    const withRealDistance = games.map((game) => {
      // if we have real GPS coords, compute actual distance; otherwise keep stored distanceKm
      const realKm =
        userLat !== null && userLng !== null
          ? haversineKm(userLat, userLng, game.latitude, game.longitude)
          : game.distanceKm;
      return { ...game, distanceKm: parseFloat(realKm.toFixed(1)) };
    });

    return withRealDistance
      .filter((game) => {
        const matchesSport = selectedSport === "All" || game.sport === selectedSport;
        const matchesDistance = game.distanceKm <= distance;
        const term = search.toLowerCase();
        const matchesSearch =
          !term ||
          game.sport.toLowerCase().includes(term) ||
          game.locationName.toLowerCase().includes(term) ||
          game.description.toLowerCase().includes(term);
        return matchesSport && matchesDistance && matchesSearch;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm); // nearest first
  }, [games, selectedSport, distance, search, userLat, userLng]);
}
