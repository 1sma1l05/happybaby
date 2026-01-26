import { api } from '@/app/providers/axios';
import { HeroType } from '@/shared/types';
import { endpoints } from '@/shared/api/endpoints';
import { fallbackDocumentsHero } from '../model';

export const getReportsHero = async (): Promise<HeroType> => {
  try {
    const response = await api.get(endpoints.pages.docs);

    if (!response.data) {
      throw new Error('No reports hero data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return fallbackDocumentsHero;
  }
};
