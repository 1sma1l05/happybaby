import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { GalleryDetailsType } from '../model';

export const getGalleryDetails = async (slug: string): Promise<GalleryDetailsType | null> => {
  try {
    const response = await api.get(endpoints.gallery.albumDetails(slug));

    if (!response.data) {
      throw new Error('No gallery details data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
