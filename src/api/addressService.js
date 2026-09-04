import api from './axiosInstance';

/**
 * GET /user/address
 * returns: [{ id, title, name, surname, phone, city, district, neighborhood, address }]
 */
export const getAddresses = async () => {
  const response = await api.get('/user/address');
  return response.data;
};

/**
 * POST /user/address
 * body: { title, name, surname, phone, city, district, neighborhood, address }
 */
export const createAddress = async (addressData) => {
  const response = await api.post('/user/address', addressData);
  return response.data;
};

/**
 * PUT /user/address
 * body: { id, title, name, surname, phone, city, district, neighborhood, address }
 */
export const updateAddress = async (addressData) => {
  const response = await api.put('/user/address', addressData);
  return response.data;
};

/**
 * DELETE /user/address/:id
 */
export const deleteAddress = async (id) => {
  const response = await api.delete(`/user/address/${id}`);
  return response.data;
};
