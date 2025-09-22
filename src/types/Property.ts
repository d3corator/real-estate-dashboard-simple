export interface Property {
  id: string | number;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms?: number;
  location: string;
  image: string;
  description?: string;
  squareFeet?: number;
  yearBuilt?: number;
  propertyType?: string;
  garage?: boolean;
  pool?: boolean;
  garden?: boolean;
  parking?: number;
  heating?: string;
  cooling?: string;
  flooring?: string;
  roof?: string;
  exterior?: string;
  lotSize?: number;
  hoa?: number;
  propertyTax?: number;
  utilities?: string[];
  nearbySchools?: string[];
  commuteTime?: string;
  walkScore?: number;
  transitScore?: number;
}

export interface FilterOptions {
  minBedrooms: number;
  searchQuery: string;
}

export type SortOption = 'price-asc' | 'price-desc' | 'none';