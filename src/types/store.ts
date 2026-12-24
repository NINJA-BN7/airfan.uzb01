import type { Product } from './database';

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = 'popular' | 'price_asc' | 'price_desc' | 'airflow_desc' | 'power_asc';

export interface CatalogFilters {
  search: string;
  category: string;
  inStockOnly: boolean;
  featuredOnly: boolean;
  minAirflow: number;
  maxAirflow: number;
  maxPower: number;
  protectionClass: string;
  sortBy: SortOption;
}

