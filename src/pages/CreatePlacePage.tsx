import { PlaceForm } from "@/features/places/components/PlaceForm";
import type { PlaceFormValues } from "@/features/places/types/place.types";

const emptyPlace: PlaceFormValues = {
  name: "",
  city: "",
  description: "",
  pricePerNight: 0,
  coverImageUrl: "",
  category: "General",
};

export function CreatePlacePage() {
  const handleSubmit = async (values: PlaceFormValues) => {
    console.info("Create place payload", values);
  };

  return (
    <section className="page">
      <div className="app-shell__card page__panel">
        <p className="eyebrow">Criar local</p>
        <h1 className="page__title">Novo local</h1>
        <p className="page__description">
          O formulário fica no domínio de places para manter regras, validação e
          payload próximos da feature.
        </p>

        <div style={{ marginTop: "1rem" }}>
          <PlaceForm
            initialValues={emptyPlace}
            submitLabel="Salvar local"
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </section>
  );
}
