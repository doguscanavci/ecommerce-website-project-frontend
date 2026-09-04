import api from './axiosInstance';

/**
 * GET /roles
 * returns: [{ id, name, code }]
 */
export const getRoles = async () => {
  const response = await api.get('/roles');
  return response.data;
};
