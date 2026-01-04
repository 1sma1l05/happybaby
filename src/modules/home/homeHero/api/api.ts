import { api } from "@/app/providers/axios"
import { endpoints } from "@/shared/api/endpoints"
import { HeroType } from "../model/types";

export const getHero = async (): Promise<HeroType> => {
    const res = await api.get(endpoints.main.mainBlock);
    return res.data[0];
}