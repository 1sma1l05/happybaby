import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { ProjectDetailsType } from '../model/types';

export const getProjectDetails = async (slug: string): Promise<ProjectDetailsType | null> => {
  try {
    const response = await api.get(endpoints.projects.projectsDetails(slug));

    if (!response.data) {
      throw new Error('No project details data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
