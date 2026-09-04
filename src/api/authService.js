import api from './axiosInstance';

/**
 * POST /login
 * body: { email, password }
 * returns: { token, name, email, role_id }
 */
export const login = async (email, password) => {
  const response = await api.post('/login', { email, password });
  return response.data;
};

/**
 * POST /signup
 * body: { name, email, password, role_id, store? }
 * returns: { message }
 */
export const signup = async (userData) => {
  const response = await api.post('/signup', userData);
  return response.data;
};

/**
 * GET /verify
 * header: Authorization: <token>
 * returns: { token, name, email, role_id }
 */
export const verifyToken = async () => {
  const response = await api.get('/verify');
  return response.data;
};
