import { Link } from "react-router-dom";
import { PlaceCard } from "@/features/places/components/PlaceCard";
import { mockPlaces } from "@/features/places/mocks/places.mock";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";
import { routePaths } from "@/routes/routePaths";

export function HomePage() {
  const { isFavorite, toggleFavorite } = useFavorites(["2"]);

  return (
    <section className="page">
      <div className="page__hero app-shell__card">
        <p className="eyebrow">Plataforma para locais</p>
        <h1 className="page__title">
          Arquitetura pronta para crescer com auth, favoritos e CRUD de locais.
        </h1>
        <p className="page__description">
          Estrutura inicial organizada por domínio para evoluir sem acoplamento
          entre telas, serviços e estado global.
        </p>

        <div className="page__actions">
          <Link className="primary-button" to={routePaths.login}>
            Acessar conta
          </Link>
          <Link className="secondary-button" to={routePaths.favorites}>
            Ver favoritos
          </Link>
        </div>
      </div>

      <div className="app-shell__card page__panel">
        <h2 className="section-title">Locais em destaque</h2>
        <div className="grid">
          {mockPlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              isFavorite={isFavorite(place.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
