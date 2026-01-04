import { useMediaQuery, breakpoints } from '@/shared/lib';
import { fakeDataEmployees } from './fakeData';
import { useTranslation } from 'react-i18next';

export const useEmployees = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const data = fakeDataEmployees;
  const { t } = useTranslation();
  return {
    employeesItems: data,
    isMobile,
    isTablet,
    t
  };
};
