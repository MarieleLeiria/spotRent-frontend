import { apiRequest } from "@/services/api";
import type {
  Place,
  PlaceFormValues,
} from "@/features/places/types/place.types";

export const placesService = {
  listPlaces() {
    return apiRequest<Place[]>("/places");
  },

  getPlaceById(placeId: string) {
    return apiRequest<Place>(`/places/${placeId}`);
  },

  createPlace(payload: PlaceFormValues) {
    return apiRequest<Place>("/places", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  updatePlace(placeId: string, payload: PlaceFormValues) {
    return apiRequest<Place>(`/places/${placeId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  deletePlace(placeId: string) {
    return apiRequest<void>(`/places/${placeId}`, {
      method: "DELETE",
    });
  },
};
