import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { FaqItemType } from '../model';

export const getFaq = async (): Promise<FaqItemType[]> => {
  const response = await api.get(endpoints.main.faqs.list);
  return response.data;
};
