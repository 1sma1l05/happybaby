import { api } from '@/app/providers/axios';
import { SocialMediaLinkType } from '../model/types';
import { endpoints } from '@/shared/api/endpoints';

export const getSocialMediaLinks = async (): Promise<SocialMediaLinkType[]> => {
  const response = await api.get(endpoints.contacts.socialMediaLinks);
  return response.data;
};
