import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { placesService } from "@/features/places/services/places.service";
import { routePaths, buildPlaceEditPath } from "@/routes/routePaths";
import type { Place } from "@/features/places/types/place.types";

export function ManagePlacePage() {
  const navigate = useNavigate();
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPlaces();
  }, []);

  const loadPlaces = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await placesService.listPlaces();
      setPlaces(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar locais");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (placeId: string) => {
    if (confirm("Tem certeza que deseja deletar este local?")) {
      try {
        await placesService.deletePlace(placeId);
        setPlaces(places.filter((p) => p.id !== placeId));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao deletar local");
      }
    }
  };

  return (
    <div className="page">
      <div className="page__hero">
        <p className="eyebrow">Gerenciamento</p>
        <h1 className="page__title">Meus Locais</h1>
        <div className="page__actions">
          <button
            className="primary-button"
            onClick={() => navigate(routePaths.createPlace)}
          >
            Criar novo local
          </button>
        </div>
      </div>

      {error && (
        <div className="status-banner status-banner--danger">{error}</div>
      )}

      {isLoading ? (
        <p>Carregando...</p>
      ) : places.length === 0 ? (
        <div className="empty-state">
          <p>Você ainda não criou nenhum local.</p>
        </div>
      ) : (
        <div className="grid">
          {places.map((place) => (
            <div key={place.id} className="card">
              <div className="card__cover">
                {place.coverImageUrl && (
                  <img src={place.coverImageUrl} alt={place.name} />
                )}
              </div>
              <h3 className="card__title">{place.name}</h3>
              <p className="card__meta">{place.city}</p>
              <div className="card__footer" style={{ gap: "0.375rem" }}>
                <button
                  className="secondary-button"
                  style={{ fontSize: "0.875rem", padding: "0.6rem 0.9rem" }}
                  onClick={() => navigate(buildPlaceEditPath(place.id))}
                >
                  Editar
                </button>
                <button
                  className="secondary-button"
                  style={{
                    fontSize: "0.875rem",
                    padding: "0.6rem 0.9rem",
                    color: "var(--danger)",
                  }}
                  onClick={() => handleDelete(place.id)}
                >
                  Deletar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
