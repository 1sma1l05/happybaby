import { api } from "@/app/providers/axios";
import { endpoints } from "@/shared/api/endpoints";
import { TeamItemType } from "../model";

export const getTeam = async (): Promise<TeamItemType[]> => {
    const response = await api.get(endpoints.about.team);
    return response.data;
}