import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { AboutContactsType } from '../model';

export const getAboutContacts = async (): Promise<AboutContactsType | null> => {
  try {
    const response = await api.get(endpoints.about.contacts);

    if (!response.data || !response.data.length) {
      throw new Error('No about contacts data');
    }

    return response.data[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};
