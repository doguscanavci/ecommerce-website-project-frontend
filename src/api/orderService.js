import api from './axiosInstance';

/**
 * GET /order
 * returns: [{ id, order_date, card_no, card_name, card_expire_month, card_expire_year, price, products: [...] }]
 */
export const getOrders = async () => {
  const response = await api.get('/order');
  return response.data;
};

/**
 * POST /order
 * body: {
 *   address_id, card_no, card_name, card_expire_month, card_expire_year,
 *   card_ccv, price, products: [{ product_id, count, detail }]
 * }
 */
export const createOrder = async (orderData) => {
  const response = await api.post('/order', orderData);
  return response.data;
};
