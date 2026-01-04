import { api } from "@/app/providers/axios"
import { Partner } from "../model";
import { endpoints } from "@/shared/api/endpoints";

export const getPartners = async (): Promise<Partner[]> => {
    const response = await api.get(endpoints.main.partners.list);
    return response.data;
}