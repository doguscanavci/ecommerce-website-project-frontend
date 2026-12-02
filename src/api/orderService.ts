import api from './axiosInstance';
import type { CreateOrderPayload, Order } from '../types/api';

/**
 * GET /order
 * returns: Order[]
 */
export const getOrders = async (): Promise<Order[]> => {
  const response = await api.get<Order[]>('/order');
  return response.data;
};

/**
 * POST /order
 * body: CreateOrderPayload
 * returns: Order (oluşturulan sipariş)
 */
export const createOrder = async (orderData: CreateOrderPayload): Promise<Order> => {
  const response = await api.post<Order>('/order', orderData);
  return response.data;
};
