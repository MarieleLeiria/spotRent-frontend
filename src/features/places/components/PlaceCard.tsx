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
        aria-label={`Ver detalhes de ${place.name}`}
      >
        <div className="card__cover">
          <img src={place.coverImageUrl} alt={place.name} />
        </div>
        <h3 className="card__title">{place.name}</h3>
      </Link>
      <p className="card__meta">{place.city}</p>
      <p className="card__description">{place.description}</p>

      <div className="card__footer">
        <span className="pill">R$ {place.pricePerNight}/noite</span>
        <FavoriteButton
          isActive={isFavorite}
          onClick={() => onToggleFavorite?.(place.id)}
          label={isFavorite ? "Remover dos favoritos" : "Favoritar"}
        />
      </div>
    </article>
  );
}
