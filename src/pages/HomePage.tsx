import { PlaceCard } from "@/features/places/components/PlaceCard";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";
import { usePlaces } from "@/features/places/hooks/usePlaces";

export function HomePage() {
  const { places, isLoading } = usePlaces();
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <section className="page">
      <div className="page__hero app-shell__card">
        <p className="eyebrow">Reserve seu espaço</p>
        <h1 className="page__title">
          Encontre o espaço perfeito para seu evento em um só lugar.
        </h1>
        <p className="page__description">Seu evento começa aqui.</p>
      </div>

      <div className="app-shell__card page__panel">
        <h2 className="section-title">Locais em destaque</h2>
        {isLoading ? (
          <p>Carregando locais...</p>
        ) : places.length === 0 ? (
          <p>Nenhum local encontrado.</p>
        ) : (
          <div className="grid">
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isFavorite={favoriteIds.includes(place.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
