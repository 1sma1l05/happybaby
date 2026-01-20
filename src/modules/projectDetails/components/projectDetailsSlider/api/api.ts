import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { ProjectDetailsMediaType } from "../model";

export const getProjectDetailsMedia = async (slug: string): Promise<ProjectDetailsMediaType[]> => {
    const response = await api.get(endpoints.projects.projectsDetailsMedia(slug));
    return response.data;
}