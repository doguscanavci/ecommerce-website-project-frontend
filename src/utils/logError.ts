import { isAxiosError } from 'axios';

// Hata nesnesinin tamamını konsola yazmak axios'ta config.headers.Authorization'ı (token) da açığa çıkarır.
// Bu yüzden yalnızca güvenli bir özet yazılır: bağlam + hata mesajı + varsa HTTP durum kodu.
export const logError = (context: string, err: unknown): void => {
  const message = err instanceof Error ? err.message : 'Bilinmeyen hata';
  const status = isAxiosError(err) ? err.response?.status : undefined;
  console.error(status ? `${context}: ${message} (HTTP ${status})` : `${context}: ${message}`);
};
