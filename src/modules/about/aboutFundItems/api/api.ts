import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { AboutFundItemsType } from "../model";

export const getAboutFundItems = async (): Promise<AboutFundItemsType> => {
    const response = await api.get(endpoints.about_fund.items);
    return response.data;
}