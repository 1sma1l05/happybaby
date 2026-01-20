import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { ProjectDetailsType } from "../model";

export const getProjectDetails = async (slug: string): Promise<ProjectDetailsType> => {
    const response = await api.get(endpoints.projects.projectsDetails(slug));
    return response.data;
} 