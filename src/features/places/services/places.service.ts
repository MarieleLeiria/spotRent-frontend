import { apiRequest } from "@/services/api";
import type {
  Place,
  PlaceFormValues,
} from "@/features/places/types/place.types";

export const placesService = {
  listPlaces() {
    return apiRequest<Place[]>("/locals");
  },

  getPlaceById(placeId: string) {
    return apiRequest<Place>(`/locals/${placeId}`);
  },

  createPlace(payload: PlaceFormValues) {
    return apiRequest<Place>("/locals", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  updatePlace(placeId: string, payload: PlaceFormValues) {
    return apiRequest<Place>(`/locals/${placeId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  deletePlace(placeId: string) {
    return apiRequest<void>(`/locals/${placeId}`, {
      method: "DELETE",
    });
  },
};
