import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { Partner } from '../model/types';

export const getPartners = async (): Promise<Partner[]> => {
  try {
    const response = await api.get(endpoints.main.partners.list);

    if (!response.data) {
      throw new Error('No partners data');
    }

    return response.data;
  } catch (error) {
    console.error('getPartners error:', error);
    return [];
  }
};
