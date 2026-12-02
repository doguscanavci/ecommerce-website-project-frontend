import api from './axiosInstance';
import type { Category } from '../types/api';

/**
 * GET /categories
 * returns: Category[]
 */
export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>('/categories');
  return response.data;
};
