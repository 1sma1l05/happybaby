import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { GalleryDetailsType } from '../model';

export const getGalleryDetails = async (slug: string): Promise<GalleryDetailsType> => {
    const response = await api.get(endpoints.gallery.albumDetails(slug));
    return response.data;
};

