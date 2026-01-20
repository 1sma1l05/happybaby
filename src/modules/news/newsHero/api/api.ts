import { api } from "@/app/providers/axios";
import { HeroType } from "@/shared/types";
import { endpoints } from "@/shared/api/endpoints";

export const getNewsHero = async (): Promise<HeroType> => {
    const response = await api.get(endpoints.pages.news);
    return response.data;
};