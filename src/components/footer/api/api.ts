import { api } from '@/app/providers/axios';
import { AddressType } from '../model';
import { endpoints } from '@/shared/api/endpoints';

export const getAddress = async (): Promise<AddressType> => {
  const response = await api.get(endpoints.contacts.address);
  return response.data;
};
