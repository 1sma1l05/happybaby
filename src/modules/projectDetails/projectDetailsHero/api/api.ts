import { api } from "@/app/providers/axios";
import { ProjectDetailsType } from "../model/types";
import { endpoints } from "@/shared/api/endpoints";

export const getProjectDetails = async (slug: string): Promise<ProjectDetailsType> => {
    const response = await api.get(endpoints.projects.projectsDetails(slug));
    return response.data;
}