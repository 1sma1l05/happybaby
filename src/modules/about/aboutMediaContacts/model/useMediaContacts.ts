import { useTranslation } from 'react-i18next';
import { fakeDataMediaContacts } from './fakeData';

export const useMediaContacts = () => {
  const data = fakeDataMediaContacts;
  const { t } = useTranslation();
  return { ...data, t };
};
