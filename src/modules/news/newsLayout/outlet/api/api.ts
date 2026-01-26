import { api } from '@/app/providers/axios';
import { NewsItemType } from '../../model';
import { endpoints } from '@/shared/api/endpoints';

export const getPublicationsNewsType = async (
  news_type: string,
  page: number,
  limit: number,
): Promise<{ results: NewsItemType[]; count: number }> => {
  try {
    const response = await api.get(endpoints.news.publicationsNewsType(news_type, page, limit));
    return response.data || { results: [], count: 0 };
  } catch {
    return { results: [], count: 0 };
  }
};
