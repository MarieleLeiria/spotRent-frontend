import { Link, useParams } from "react-router-dom";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { mockPlaces } from "@/features/places/mocks/places.mock";
import { buildPlaceEditPath, routePaths } from "@/routes/routePaths";

export function PlaceDetailsPage() {
  const { placeId } = useParams();
  const place = mockPlaces.find((item) => item.id === placeId);

  if (!place) {
    return (
      <section className="page">
        <div className="app-shell__card page__panel empty-state">
          Local não encontrado.
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="app-shell__card page__panel layout-grid">
        <div>
          <p className="eyebrow">Detalhes do local</p>
          <h1 className="page__title">{place.name}</h1>
          <p className="page__description">{place.description}</p>
          <div className="page__actions" style={{ marginTop: "1rem" }}>
            <Link className="secondary-button" to={routePaths.home}>
              Voltar
            </Link>
            <Link
              className="secondary-button"
              to={buildPlaceEditPath(place.id)}
            >
              Editar
            </Link>
            <FavoriteButton isActive={Boolean(place.isFavorite)} />
          </div>
        </div>

        <div className="card__cover" style={{ margin: 0 }}>
          <img src={place.coverImageUrl} alt={place.name} />
        </div>
      </div>
    </section>
  );
}
