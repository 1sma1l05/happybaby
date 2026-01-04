import { useTranslation } from 'react-i18next';
import { fakeDataRelatedProjects } from './fakeData';

export const useRelatedProjects = () => {
  const data = fakeDataRelatedProjects;
  const { t } = useTranslation();
  return { data, t };
};
