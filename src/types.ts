export type Category = 'Top' | 'Bottom' | 'Shoes' | 'Accessory' | 'Outerwear';

export interface StorageLocation {
  id: string;
  name: string;
  description?: string;
}

export interface ClothingItem {
  id: string;
  image: string; // Base64 string for MVP
  category: Category;
  locationId: string;
  tags: string[];
  createdAt: number;
}
