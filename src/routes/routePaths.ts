export const routePaths = {
  home: "/",
  login: "/login",
  favorites: "/favorites",
  placeDetails: "/places/:placeId",
  createPlace: "/creator/places/new",
  editPlace: "/creator/places/:placeId/edit",
  managePlace: "/creator/places",
} as const;

export function buildPlaceDetailsPath(placeId: string) {
  return `/places/${placeId}`;
}

export function buildPlaceEditPath(placeId: string) {
  return `/creator/places/${placeId}/edit`;
}
