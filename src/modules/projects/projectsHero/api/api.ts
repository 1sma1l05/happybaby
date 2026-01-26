import { api } from '@/app/providers/axios';
import { HeroType } from '@/shared/types';
import { endpoints } from '@/shared/api/endpoints';
import { fallbackProjectsHero } from '../model';

export const getProjectsHero = async (): Promise<HeroType> => {
  try {
    const response = await api.get(endpoints.pages.projects);

    if (!response.data) {
      throw new Error('No Projects Hero data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return fallbackProjectsHero;
  }
};
