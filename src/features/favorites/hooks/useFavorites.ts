import { useEffect, useState } from "react";
import { favoritesService } from "@/features/favorites/services/favorites.service";

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadFavorites = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await favoritesService.listFavorites();
      setFavoriteIds(response);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Falha ao carregar favoritos",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = async (placeId: string) => {
    // Otimistic update
    setFavoriteIds((currentIds) =>
      currentIds.includes(placeId)
        ? currentIds.filter((id) => id !== placeId)
        : [...currentIds, placeId],
    );

    try {
      await favoritesService.toggleFavorite(placeId);
    } catch (error) {
      // Reverter em caso de erro
      await loadFavorites();
      const errorMsg =
        error instanceof Error ? error.message : "Erro ao atualizar favorito";
      setErrorMessage(errorMsg);
    }
  };

  const isFavorite = (placeId: string) => favoriteIds.includes(placeId);

  useEffect(() => {
    void loadFavorites();
  }, []);

  return {
    favoriteIds,
    isLoading,
    errorMessage,
    toggleFavorite,
    isFavorite,
    refreshFavorites: loadFavorites,
  };
}
