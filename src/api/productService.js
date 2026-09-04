import api from './axiosInstance';

/**
 * GET /products?category&sort&filter&limit&offset
 * returns: { products: [...], total }
 */
export const getProducts = async ({ category, sort, filter, limit, offset } = {}) => {
  const params = {};
  if (category) params.category = category;
  if (sort) params.sort = sort;
  if (filter) params.filter = filter;
  if (limit) params.limit = limit;
  if (offset !== undefined) params.offset = offset;

  const response = await api.get('/products', { params });
  return response.data;
};

/**
 * GET /products/:id
 * returns: { id, name, description, price, stock, rating, sell_count, category_id, store_id, images }
 */
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};
