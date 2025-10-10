export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  quantity?: number;
  rating?: {
    rate: number;
    count: number;
  };
}
export interface ProductFilter {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  searchTerm?: string;
  rating?: number;
}

export interface ProductListParams {
  page?: number;
  limit?: number;
  sortBy?: 'price' | 'title' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}
