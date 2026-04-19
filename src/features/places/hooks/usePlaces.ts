import { useEffect, useState } from "react";
import { placesService } from "@/features/places/services/places.service";
import type { Place } from "@/features/places/types/place.types";

export function usePlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadPlaces = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await placesService.listPlaces();
      console.log("Locais carregados:", response);
      setPlaces(response);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Falha ao carregar locais",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadPlaces();
  }, []);

  return {
    places,
    isLoading,
    errorMessage,
    refreshPlaces: loadPlaces,
  };
}
