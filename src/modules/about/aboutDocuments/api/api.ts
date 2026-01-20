import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { DocumentsItemType } from "../model/types";

export const getDocumentsList = async (): Promise<DocumentsItemType[]> => {
    const response = await api.get(endpoints.about.docs);
    return response.data;
}