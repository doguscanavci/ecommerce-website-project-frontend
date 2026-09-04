import api from './axiosInstance';

/**
 * GET /user/card
 * returns: [{ id, card_no, expire_month, expire_year, name_on_card }]
 */
export const getCards = async () => {
  const response = await api.get('/user/card');
  return response.data;
};

/**
 * POST /user/card
 * body: { card_no, expire_month, expire_year, name_on_card }
 */
export const createCard = async (cardData) => {
  const response = await api.post('/user/card', cardData);
  return response.data;
};

/**
 * PUT /user/card
 * body: { id, card_no, expire_month, expire_year, name_on_card }
 */
export const updateCard = async (cardData) => {
  const response = await api.put('/user/card', cardData);
  return response.data;
};

/**
 * DELETE /user/card/:id
 */
export const deleteCard = async (id) => {
  const response = await api.delete(`/user/card/${id}`);
  return response.data;
};
