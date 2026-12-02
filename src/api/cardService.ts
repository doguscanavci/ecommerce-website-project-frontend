import api from './axiosInstance';
import type { Card, CardPayload, CardUpdatePayload, MessageResponse } from '../types/api';

/**
 * GET /user/card
 * returns: Card[]
 */
export const getCards = async (): Promise<Card[]> => {
  const response = await api.get<Card[]>('/user/card');
  return response.data;
};

/**
 * POST /user/card
 * body: CardPayload
 * returns: Card (oluşturulan kart)
 */
export const createCard = async (cardData: CardPayload): Promise<Card> => {
  const response = await api.post<Card>('/user/card', cardData);
  return response.data;
};

/**
 * PUT /user/card
 * body: CardUpdatePayload
 * returns: Card (güncellenen kart)
 */
export const updateCard = async (cardData: CardUpdatePayload): Promise<Card> => {
  const response = await api.put<Card>('/user/card', cardData);
  return response.data;
};

/**
 * DELETE /user/card/:id
 * returns: MessageResponse
 */
export const deleteCard = async (id: number): Promise<MessageResponse> => {
  const response = await api.delete<MessageResponse>(`/user/card/${id}`);
  return response.data;
};
