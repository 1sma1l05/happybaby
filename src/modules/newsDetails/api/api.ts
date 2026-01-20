import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { PublicationDetailsType } from "../model";

export const getPublicationDetails = async (slug: string): Promise<PublicationDetailsType> => {
    const response = await api.get(endpoints.news.publicationDetails(slug));
    return response.data;
}