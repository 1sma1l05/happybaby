import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { ProjectType } from '@/shared/types';

export const getProjects = async (): Promise<ProjectType[]> => {
  const response = await api.get(endpoints.projects.projectsList);
  return response.data;
};
