import { api } from "@/app/providers/axios";
import { DocumentType } from "../model";
import { endpoints } from "@/shared/api/endpoints";

export const getDocuments = async (): Promise<DocumentType[]> => {
    const response = await api.get(endpoints.documents.reports);
    return response.data;
}