import { api } from '@/app/providers/axios';
import { VideoType } from '../model';
import { endpoints } from '@/shared/api/endpoints';

export const getGalleryVideos = async (): Promise<VideoType[]> => {
  try {
    const response = await api.get(endpoints.gallery.videos);

    if (!response.data) {
      throw new Error('No gallery videos data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
