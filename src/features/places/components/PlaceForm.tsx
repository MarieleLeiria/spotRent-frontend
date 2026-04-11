import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import type { PlaceFormValues } from "@/features/places/types/place.types";

type PlaceFormProps = {
  initialValues?: PlaceFormValues;
  submitLabel: string;
  onSubmit: (values: PlaceFormValues) => Promise<void> | void;
};

const defaultValues: PlaceFormValues = {
  name: "",
  city: "",
  description: "",
  pricePerNight: 0,
  coverImageUrl: "",
  category: "General",
};

export function PlaceForm({
  initialValues,
  submitLabel,
  onSubmit,
}: PlaceFormProps) {
  const [values, setValues] = useState<PlaceFormValues>(
    initialValues ?? defaultValues,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialValues) {
      setValues(initialValues);
    }
  }, [initialValues]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      await onSubmit(values);
      setStatusMessage("Dados preparados para integração com a API.");
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Falha ao salvar o local",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = <Key extends keyof PlaceFormValues>(
    field: Key,
    value: PlaceFormValues[Key],
  ) => {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Nome do local</label>
        <input
          id="name"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Ex: Loft Jardins"
        />
      </div>

      <div className="field">
        <label htmlFor="city">Cidade</label>
        <input
          id="city"
          value={values.city}
          onChange={(event) => updateField("city", event.target.value)}
          placeholder="Ex: São Paulo"
        />
      </div>

      <div className="field">
        <label htmlFor="pricePerNight">Preço por noite</label>
        <input
          id="pricePerNight"
          type="number"
          min="0"
          value={values.pricePerNight}
          onChange={(event) =>
            updateField("pricePerNight", Number(event.target.value))
          }
          placeholder="0"
        />
      </div>

      <div className="field">
        <label htmlFor="category">Categoria</label>
        <input
          id="category"
          value={values.category}
          onChange={(event) => updateField("category", event.target.value)}
          placeholder="Loft, Casa, Studio"
        />
      </div>

      <div className="field">
        <label htmlFor="coverImageUrl">Imagem de capa</label>
        <input
          id="coverImageUrl"
          value={values.coverImageUrl}
          onChange={(event) => updateField("coverImageUrl", event.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="field">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          value={values.description}
          onChange={(event) => updateField("description", event.target.value)}
          placeholder="Explique os principais diferenciais do local"
        />
      </div>

      {statusMessage ? (
        <div className="status-banner">{statusMessage}</div>
      ) : null}

      <div className="form__actions">
        <button
          className="primary-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Salvando..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
