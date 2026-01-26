import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { ProjectType } from '@/shared/types';

export const getProjects = async (): Promise<ProjectType[]> => {
  try {
    const response = await api.get(endpoints.projects.projectsList);

    if (!response.data) {
      throw new Error('No projects data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
