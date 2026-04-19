import { PlaceCard } from "@/features/places/components/PlaceCard";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";
import { usePlaces } from "@/features/places/hooks/usePlaces";

export function FavoritesPage() {
  const { places, isLoading: placesLoading } = usePlaces();
  const {
    favoriteIds,
    toggleFavorite,
    isLoading: favoritesLoading,
  } = useFavorites();

  const isLoading = placesLoading || favoritesLoading;
  const favoritePlaces = places.filter((place) =>
    favoriteIds.includes(place.id),
  );

  return (
    <section className="page">
      <div className="page__hero app-shell__card">
        <h2 className="page__title">Favoritos</h2>
      </div>

      <div className="page__panel">
        {isLoading ? (
          <p>Carregando favoritos...</p>
        ) : favoritePlaces.length > 0 ? (
          <div className="grid">
            {favoritePlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isFavorite={favoriteIds.includes(place.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">Nenhum favorito salvo ainda.</div>
        )}
      </div>
    </section>
  );
}
