import { api } from '@/app/providers/axios';
import { DocumentType } from '../model';
import { endpoints } from '@/shared/api/endpoints';

export const getDocuments = async (): Promise<DocumentType[]> => {
  try {
    const response = await api.get(endpoints.documents.reports);

    if (!response.data) {
      throw new Error('No documents data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
