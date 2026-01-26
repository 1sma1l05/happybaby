import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { TeamItemType } from '../model';

export const getTeam = async (): Promise<TeamItemType[]> => {
  try {
    const response = await api.get(endpoints.about.team);

    if (!response.data) {
      throw new Error('No team data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
