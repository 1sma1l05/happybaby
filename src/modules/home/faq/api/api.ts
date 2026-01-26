import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { FaqItemType } from '../model/types';

export const getFaq = async (): Promise<FaqItemType[]> => {
  try {
    const response = await api.get(endpoints.main.faqs.list);

    if (!response.data) {
      throw new Error('No FAQ data');
    }

    return response.data;
  } catch (error) {
    console.error('getFaq error:', error);
    return [];
  }
};
