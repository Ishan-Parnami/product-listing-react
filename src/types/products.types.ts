export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface ApiProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  images?: string[];
  rating: number;
  stock: number;
}

export interface ApiProductsPayload {
  page: number;
  limit: number;
  totalPages: number;
  previousPage: boolean;
  nextPage: boolean;
  totalItems: number;
  currentPageItems: number;
  data: ApiProduct[];
}

export interface ApiResponse {
  statusCode: number;
  data: ApiProductsPayload;
  message: string;
  success: boolean;
}

export interface FetchProductsParams {
  page?: number;
  limit?: number;
}

export interface ProductsResult {
  products: Product[];
  page: number;
  limit: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  totalItems: number;
}