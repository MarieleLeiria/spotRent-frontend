import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { placesService } from "@/features/places/services/places.service";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";
import { ImageCarousel } from "@/features/places/components/ImageCarousel";
import type { Place } from "@/features/places/types/place.types";
import { buildPlaceEditPath, routePaths } from "@/routes/routePaths";

export function PlaceDetailsPage() {
  const { placeId } = useParams();
  const [place, setPlace] = useState<Place | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { favoriteIds, toggleFavorite } = useFavorites();

  useEffect(() => {
    if (!placeId) {
      setErrorMessage("ID do local não fornecido");
      setIsLoading(false);
      return;
    }

    const loadPlace = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const response = await placesService.getPlaceById(placeId);
        setPlace(response);
      } catch (error) {
        setErrorMessage(
          error instanceof Error ? error.message : "Local não encontrado",
        );
        setPlace(null);
      } finally {
        setIsLoading(false);
      }
    };

    void loadPlace();
  }, [placeId]);

  if (isLoading) {
    return (
      <section className="page">
        <div className="app-shell__card page__panel empty-state">
          Carregando...
        </div>
      </section>
    );
  }

  if (!place || errorMessage) {
    return (
      <section className="page">
        <div className="app-shell__card page__panel empty-state">
          {errorMessage || "Local não encontrado."}
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="app-shell__card page__panel layout-grid">
        <div>
          <p className="eyebrow">Detalhes do local</p>
          <h1 className="page__title">{place.title}</h1>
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
            <FavoriteButton
              isActive={favoriteIds.includes(place.id)}
              onClick={() => toggleFavorite(place.id)}
              label={
                favoriteIds.includes(place.id)
                  ? "Remover dos favoritos"
                  : "Favoritar"
              }
            />
          </div>
        </div>

        <ImageCarousel
          images={place.images}
          alt={place.city}
          capacity={place.capacity}
        />
      </div>
    </section>
  );
}
