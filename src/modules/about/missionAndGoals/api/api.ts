import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { MissionAndGoalsType } from '../model/types';
import { fallbackMissionAndGoals } from '../model';

export const getMissionAndGoals = async (): Promise<MissionAndGoalsType> => {
  try {
    const response = await api.get(endpoints.about.missionAndGoals);

    if (!response.data) {
      throw new Error('No MissionAndGoals data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return fallbackMissionAndGoals;
  }
};
