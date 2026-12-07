import api from './axiosInstance';
import type { Role } from '../types/api';

/**
 * GET /roles
 * returns: Role[]
 */
export const getRoles = async (): Promise<Role[]> => {
  const response = await api.get<Role[]>('/roles');
  return response.data;
};
