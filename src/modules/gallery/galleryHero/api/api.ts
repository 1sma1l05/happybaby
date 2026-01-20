import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { HeroType } from "@/shared/types";

export const getGallery = async (): Promise<HeroType> => {
    const response = await api.get(endpoints.pages.gallery);
    return response.data;
}