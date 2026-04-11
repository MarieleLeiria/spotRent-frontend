import { apiRequest } from "@/services/api";

export const favoritesService = {
  listFavorites() {
    return apiRequest<string[]>("/favorites");
  },

  toggleFavorite(placeId: string) {
    return apiRequest<{ placeId: string; favorite: boolean }>(
      `/favorites/${placeId}`,
      {
        method: "POST",
      },
    );
  },
};
