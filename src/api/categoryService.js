import api from './axiosInstance';

/**
 * GET /categories
 * returns: [{ id, title, img, gender, rating, code }]
 */
export const getCategories = async () => {
  const response = await api.get('/categories');
  return response.data;
};
