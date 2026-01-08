import { HeroType } from '../model/types';
import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';

export const getHero = async (): Promise<HeroType> => {
  const res = await api.get(endpoints.main.mainBlock);
  return res.data[0];
};
