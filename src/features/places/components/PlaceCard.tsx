import { Link } from "react-router-dom";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import type { Place } from "@/features/places/types/place.types";
import { buildPlaceDetailsPath } from "@/routes/routePaths";

type PlaceCardProps = {
  place: Place;
  isFavorite?: boolean;
  onToggleFavorite?: (placeId: string) => void;
};

export function PlaceCard({
  place,
  isFavorite = false,
  onToggleFavorite,
}: PlaceCardProps) {
  return (
    <article className="card">
      <Link
        to={buildPlaceDetailsPath(place.id)}
        aria-label={`Ver detalhes de ${place.title}`}
      >
        <div className="card__cover">
          <img src={place.images[0].url} alt={place.title} />
          <button
            className="card__favorite"
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite?.(place.id);
            }}
          >
            <FavoriteButton
              isActive={isFavorite}
              onClick={() => onToggleFavorite?.(place.id)}
              label={isFavorite ? "Remover dos favoritos" : "Favoritar"}
            />
          </button>
        </div>
      </Link>

      <div className="card__footer">
        <h3 className="card__place-title">{place.title}</h3>

        <div className="card__info">
          <span className="card__category">{place.category}</span>
          <span className="card__location">📍 {place.city}</span>
        </div>

        {/* <div className="card__meta">
          <span>👥 {place.capacity} pessoas</span>
          <span className="card__price">R$ {place.price}</span>
        </div> */}
      </div>
    </article>
  );
}
