import { api } from "@/app/providers/axios";
import { VideoType } from "../model";
import { endpoints } from "@/shared/api/endpoints";

export const getGalleryVideos = async (): Promise<VideoType[]> => {
    const response = await api.get(endpoints.gallery.videos);
    return response.data;
}