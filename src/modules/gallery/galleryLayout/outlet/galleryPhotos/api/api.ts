import { api } from '@/app/providers/axios';
import { PhotoType } from '../model';
import { endpoints } from '@/shared/api/endpoints';

export const getGalleryPhotos = async (): Promise<PhotoType[]> => {
  try {
    const response = await api.get(endpoints.gallery.photos);

    if (!response.data) {
      throw new Error('No gallery photos data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
