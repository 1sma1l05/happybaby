import { api } from "@/app/providers/axios";
import { AlbumType } from "../model";
import { endpoints } from "@/shared/api/endpoints";

export const getGalleryAlbums = async (): Promise<AlbumType[]> => {
    const response = await api.get(endpoints.gallery.albums);
    return response.data;
}  