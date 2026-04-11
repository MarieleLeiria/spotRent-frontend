import { useParams } from "react-router-dom";
import { PlaceForm } from "@/features/places/components/PlaceForm";
import { mockPlaces } from "@/features/places/mocks/places.mock";
import type { PlaceFormValues } from "@/features/places/types/place.types";

export function EditPlacePage() {
  const { placeId } = useParams();
  const existingPlace = mockPlaces.find((place) => place.id === placeId);

  const initialValues: PlaceFormValues = existingPlace
    ? {
        name: existingPlace.name,
        city: existingPlace.city,
        description: existingPlace.description,
        pricePerNight: existingPlace.pricePerNight,
        coverImageUrl: existingPlace.coverImageUrl,
        category: existingPlace.category ?? "General",
      }
    : {
        name: "",
        city: "",
        description: "",
        pricePerNight: 0,
        coverImageUrl: "",
        category: "General",
      };

  const handleSubmit = async (values: PlaceFormValues) => {
    console.info("Update place payload", { placeId, values });
  };

  return (
    <section className="page">
      <div className="app-shell__card page__panel">
        <p className="eyebrow">Editar local</p>
        <h1 className="page__title">Atualizar dados do local</h1>
        <p className="page__description">
          Este fluxo deve ficar restrito ao papel creator. A estrutura de rotas
          já está preparada para isso.
        </p>

        <div style={{ marginTop: "1rem" }}>
          <PlaceForm
            initialValues={initialValues}
            submitLabel="Salvar alterações"
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </section>
  );
}
