import api from './axiosInstance';
import type { AuthResponse, LoginPayload, MessageResponse, SignupPayload } from '../types/api';

/**
 * POST /login
 * body: LoginPayload
 * returns: AuthResponse
 */
export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const body: LoginPayload = { email, password };
  const response = await api.post<AuthResponse>('/login', body);
  return response.data;
};

/**
 * POST /signup
 * body: SignupPayload
 * returns: MessageResponse
 */
export const signup = async (userData: SignupPayload): Promise<MessageResponse> => {
  const response = await api.post<MessageResponse>('/signup', userData);
  return response.data;
};

/**
 * GET /verify
 * header: Authorization: Bearer <token>
 * returns: AuthResponse
 */
export const verifyToken = async (): Promise<AuthResponse> => {
  const response = await api.get<AuthResponse>('/verify');
  return response.data;
};
