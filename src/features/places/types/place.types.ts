export type Place = {
  id: string;
  name: string;
  city: string;
  description: string;
  pricePerNight: number;
  coverImageUrl: string;
  category?: string;
  isFavorite?: boolean;
};

export type PlaceFormValues = {
  name: string;
  city: string;
  description: string;
  pricePerNight: number;
  coverImageUrl: string;
  category: string;
};
