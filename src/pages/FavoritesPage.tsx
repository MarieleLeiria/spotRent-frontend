import { PlaceCard } from "@/features/places/components/PlaceCard";
import { mockPlaces } from "@/features/places/mocks/places.mock";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";

export function FavoritesPage() {
  const { isFavorite, toggleFavorite } = useFavorites(["2"]);
  const favoritePlaces = mockPlaces.filter((place) => isFavorite(place.id));

  return (
    <section className="page">
      <div className="page__hero app-shell__card">
        <p className="eyebrow">Favoritos</p>
        <h1 className="page__title">Locais salvos para retorno rápido.</h1>
        <p className="page__description">
          O estado de favoritos fica isolado no domínio correspondente, pronto
          para sincronizar com API, cache e persistência futura.
        </p>
      </div>

      <div className="app-shell__card page__panel">
        {favoritePlaces.length > 0 ? (
          <div className="grid">
            {favoritePlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isFavorite={isFavorite(place.id)}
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
