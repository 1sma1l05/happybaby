import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { NewsRelatedType } from '../model/types';

export const getPublications = async (page: number, limit: number): Promise<NewsRelatedType> => {
  const response = await api.get(endpoints.news.publications(page, limit));
  return response.data;
};
