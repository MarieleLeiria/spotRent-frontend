export type Place = {
  id: string;
  description: string;
  images: Image[];
  price: number;
  title: string;
  whatsappLink: string;
  capacity: number;
  city: string;
  category: string;
};

export type PlaceFormValues = {
  description: string;
  title: string;
  whatsappLink: string;
  capacity: number;
  city: string;
  category: string;
};

export type Image = {
  id: string;
  url: string;
  localId: string;
};
