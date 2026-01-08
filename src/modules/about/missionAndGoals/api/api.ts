import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { MissionAndGoalsType } from '../model/types';

export const getMissionAndGoals = async (): Promise<MissionAndGoalsType> => {
  const response = await api.get(endpoints.about.missionAndGoals);
  return response.data;
};
