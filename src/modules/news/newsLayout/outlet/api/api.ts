import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { NewsType } from '../../model';

export const getPublicationsNewsType = async (
  news_type: string,
  page: number,
  limit: number,
): Promise<NewsType> => {
  const response = await api.get(endpoints.news.publicationsNewsType(news_type, page, limit));
  return response.data;
};
