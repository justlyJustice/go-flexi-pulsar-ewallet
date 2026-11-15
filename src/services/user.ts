import client from './client';

export const updateBusinessName = (corporativeName: string, corporativeId: string) => {
  return client.patch<{ error: string, message: string, success: boolean, data: Record<string, any> }>(`/corporate-businesses/${corporativeId}/name`, { businessName: corporativeName });
}