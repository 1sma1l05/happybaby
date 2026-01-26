import { api } from '@/app/providers/axios';
import { HeroType } from '@/shared/types';
import { endpoints } from '@/shared/api/endpoints';
import { fallbackAboutHero } from '../model';

export const getAboutHero = async (): Promise<HeroType> => {
  try {
    const response = await api.get(endpoints.about.hero);

    if (!response.data) {
      throw new Error('No About Hero data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return fallbackAboutHero;
  }
};
