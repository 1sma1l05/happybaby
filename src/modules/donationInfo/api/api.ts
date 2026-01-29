import { api } from '@/app/providers/axios';
import { endpoints } from '@/shared/api/endpoints';
import { DonationInfoType } from '../model';

export const getDonationInfo = async (): Promise<DonationInfoType> => {
  const response = await api.get(endpoints.contacts.donationInfo);
  return response.data[0];
};
