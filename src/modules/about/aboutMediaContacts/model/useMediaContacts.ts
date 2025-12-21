import { fakeDataMediaContacts } from './fakeData';

export const useMediaContacts = () => {
  const data = fakeDataMediaContacts;
  return { ...data };
};
