import api from './axiosInstance';
import type { Address, AddressPayload, AddressUpdatePayload, MessageResponse } from '../types/api';

/**
 * GET /user/address
 * returns: Address[]
 */
export const getAddresses = async (): Promise<Address[]> => {
  const response = await api.get<Address[]>('/user/address');
  return response.data;
};

/**
 * POST /user/address
 * body: AddressPayload
 * returns: Address (oluşturulan adres)
 */
export const createAddress = async (addressData: AddressPayload): Promise<Address> => {
  const response = await api.post<Address>('/user/address', addressData);
  return response.data;
};

/**
 * PUT /user/address
 * body: AddressUpdatePayload
 * returns: Address (güncellenen adres)
 */
export const updateAddress = async (addressData: AddressUpdatePayload): Promise<Address> => {
  const response = await api.put<Address>('/user/address', addressData);
  return response.data;
};

/**
 * DELETE /user/address/:id
 * returns: MessageResponse
 */
export const deleteAddress = async (id: number): Promise<MessageResponse> => {
  const response = await api.delete<MessageResponse>(`/user/address/${id}`);
  return response.data;
};
