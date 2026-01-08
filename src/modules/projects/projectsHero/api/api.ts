import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { HeroType } from '@/shared/types';

export const getProjectsHero = async (): Promise<HeroType> => {
  const response = await api.get(endpoints.projects.hero);
  return response.data;
};
