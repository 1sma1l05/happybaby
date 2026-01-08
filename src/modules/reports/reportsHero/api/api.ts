import { api } from "@/app/providers/axios";
import { HeroType } from "@/shared/types";
import { endpoints } from "@/shared/api/endpoints";

export const getReportsHero = async (): Promise<HeroType> => {
    const response = await api.get(endpoints.pages.docs);
    return response.data;
}