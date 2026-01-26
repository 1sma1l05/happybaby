import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { ProjectDetailsMediaType } from '../model';

export const getProjectDetailsMedia = async (slug: string): Promise<ProjectDetailsMediaType[]> => {
  try {
    const response = await api.get(endpoints.projects.projectsDetailsMedia(slug));

    if (!response.data) {
      throw new Error('No project details media data');
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};
