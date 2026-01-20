import { api } from "@/app/providers/axios";
import { PhotoType } from "../model";
import { endpoints } from "@/shared/api/endpoints";

export const getGalleryPhotos = async (): Promise<PhotoType[]> => {
    const response = await api.get(endpoints.gallery.photos);
    return response.data;
}