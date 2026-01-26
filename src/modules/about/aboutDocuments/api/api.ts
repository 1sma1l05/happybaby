import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { DocumentsItemType } from '../model/types';

export const getDocumentsList = async (): Promise<DocumentsItemType[]> => {
  try {
    const response = await api.get(endpoints.about.docs);

    if (!response.data) {
      throw new Error('No documents data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
