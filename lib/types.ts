export type Badge = {
  label: string;
  status: "in" | "out";
};

export type Listing = {
  id: string;
  title: string;
  price: number;
  city: string;
  district: string;
  neighborhood: string;
  rooms: string;
  ageRange: string;
  size: number;
  unitPrice?: number;
  lat: number;
  lng: number;
  badges?: Badge[];
  date?: string;
};

export type Filters = {
  durum?: "Satılık" | "Kiralık" | "";
  kategori?: "Konut" | "İşyeri" | "Arsa" | "";
  altKategori?: string;
  rooms?: string[];
  q?: string;
  district?: string;
  ageRange?: string;
};