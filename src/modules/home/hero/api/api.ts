import { api } from '@/app/providers/axios';
import { HeroType } from '../model/types';
import { endpoints } from '@/shared/api/endpoints';
import { fallbackHero } from '../model';

export const getHero = async (): Promise<HeroType> => {
  try {
    const res = await api.get(endpoints.main.mainBlock);

    if (!res.data || !res.data.length) {
      throw new Error('No hero data');
    }

    return res.data[0];
  } catch (error) {
    console.log(error);
    return fallbackHero;
  }
};
