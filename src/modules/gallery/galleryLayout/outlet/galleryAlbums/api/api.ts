import { api } from '@/app/providers/axios';
import { AlbumType } from '../model';
import { endpoints } from '@/shared/api/endpoints';

export const getGalleryAlbums = async (): Promise<AlbumType[]> => {
  try {
    const response = await api.get(endpoints.gallery.albums);

    if (!response.data) {
      throw new Error('No gallery albums data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
