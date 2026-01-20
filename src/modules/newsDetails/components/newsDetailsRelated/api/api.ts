import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { NewsItemType } from "@/modules/news/newsLayout/model";

export const getPublications = async (): Promise<NewsItemType[]> => {
    const response = await api.get(endpoints.news.publications);
    return response.data;
}