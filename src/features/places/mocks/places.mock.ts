import type { Place } from "@/features/places/types/place.types";

export const mockPlaces: Place[] = [
  {
    id: "1",
    name: "Loft Jardins",
    city: "São Paulo",
    description:
      "Loft urbano com boa iluminação natural e acesso rápido aos principais pontos da cidade.",
    pricePerNight: 320,
    coverImageUrl:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    category: "Loft",
    isFavorite: false,
  },
  {
    id: "2",
    name: "Casa Praia Azul",
    city: "Florianópolis",
    description:
      "Casa confortável próxima da praia, ideal para estadias curtas e experiências mais tranquilas.",
    pricePerNight: 540,
    coverImageUrl:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    category: "Casa",
    isFavorite: true,
  },
  {
    id: "3",
    name: "Studio Centro",
    city: "Curitiba",
    description:
      "Studio compacto com foco em praticidade, mobilidade e estadias de trabalho.",
    pricePerNight: 260,
    coverImageUrl:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    category: "Studio",
    isFavorite: false,
  },
];
