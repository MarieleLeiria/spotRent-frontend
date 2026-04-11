import { useMemo, useState } from "react";

export function useFavorites(initialFavoriteIds: string[] = []) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(initialFavoriteIds);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const isFavorite = (placeId: string) => favoriteSet.has(placeId);

  const toggleFavorite = (placeId: string) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(placeId)
        ? currentIds.filter((id) => id !== placeId)
        : [...currentIds, placeId],
    );
  };

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
    setFavoriteIds,
  };
}
