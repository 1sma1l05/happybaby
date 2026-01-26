import { api } from '@/app/providers/axios';
import { HeroType } from '@/shared/types';
import { endpoints } from '@/shared/api/endpoints';
import { fallbackNewsHero } from '../model'; // путь поправь под проект

export const getNewsHero = async (): Promise<HeroType> => {
  try {
    const response = await api.get(endpoints.pages.news);

    if (!response.data) {
      throw new Error('No news hero data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return fallbackNewsHero;
  }
};
