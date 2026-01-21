import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { NewsItemType } from '@/shared/types';

export const getPublicationsNewsType = async (news_type: string): Promise<NewsItemType[]> => {
  const response = await api.get(endpoints.news.publicationsNewsType(news_type));
  return response.data;
};
