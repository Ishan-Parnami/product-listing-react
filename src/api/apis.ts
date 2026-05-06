import axios from 'axios';
import {
  type ApiProduct,
  type ApiResponse,
  type FetchProductsParams,
  type Product,
  type ProductsResult,
} from '../types/products.types';

const API_URL = 'https://api.freeapi.app/api/v1/public/randomproducts';
const DEFAULT_PAGE_SIZE = 12;

const normalizeProduct = (item: ApiProduct): Product => ({
  id: item.id,
  title: item.title,
  description: item.description,
  price: item.price,
  category: item.category,
  image: item.thumbnail || item.images?.[0] || '',
  rating: {
    rate: item.rating,
    count: item.stock,
  },
});

export const fetchProducts = async (params: FetchProductsParams = {}): Promise<ProductsResult> => {
  try {
    const page = params.page ?? 1;
    const limit = params.limit ?? DEFAULT_PAGE_SIZE;
    const response = await axios.get<ApiResponse>(API_URL, {
      params: { page, limit },
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch products');
    }

    return {
      products: response.data.data.data.map(normalizeProduct),
      page: response.data.data.page,
      limit: response.data.data.limit,
      totalPages: response.data.data.totalPages,
      hasPreviousPage: response.data.data.previousPage,
      hasNextPage: response.data.data.nextPage,
      totalItems: response.data.data.totalItems,
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};