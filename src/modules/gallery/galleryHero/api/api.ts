import { api } from '@/app/providers/axios';
import { HeroType } from '@/shared/types';
import { endpoints } from '@/shared/api/endpoints';
import { fallbackGalleryHero } from '../model';

export const getGallery = async (): Promise<HeroType | null> => {
  try {
    const response = await api.get(endpoints.pages.gallery);

    if (!response.data) {
      throw new Error('No gallery hero data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return fallbackGalleryHero;
  }
};
