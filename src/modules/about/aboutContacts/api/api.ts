import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { AboutContactsType } from "../model";

export const getAboutContacts = async (): Promise<AboutContactsType> => {
    const response = await api.get(endpoints.about.contacts);
    return response.data[0];
}