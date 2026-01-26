import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { PublicationDetailsType } from '../model';

export const getPublicationDetails = async (
  slug: string,
): Promise<PublicationDetailsType | null> => {
  try {
    const response = await api.get(endpoints.news.publicationDetails(slug));

    if (!response.data) {
      throw new Error('No publication details data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
