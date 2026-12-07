import api from './axiosInstance';
import type { Product, ProductListResponse, ProductQueryParams } from '../types/api';

/**
 * GET /products?category&sort&filter&limit&offset
 * returns: ProductListResponse
 */
export const getProducts = async (
  { category, sort, filter, limit, offset }: ProductQueryParams = {}
): Promise<ProductListResponse> => {
  // Boş nesneye tip vermezsek TypeScript onu `{}` sanar ve alan eklemeye izin vermez
  const params: ProductQueryParams = {};
  if (category) params.category = category;
  if (sort) params.sort = sort;
  if (filter) params.filter = filter;
  if (limit) params.limit = limit;
  if (offset !== undefined) params.offset = offset;

  const response = await api.get<ProductListResponse>('/products', { params });
  return response.data;
};

/**
 * GET /products/:id
 * returns: Product
 * id: URL'den (useParams) string olarak da gelebildiği için number | string
 */
export const getProductById = async (id: number | string): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};
