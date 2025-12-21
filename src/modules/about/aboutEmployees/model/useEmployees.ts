import { useMediaQuery, breakpoints } from '@/shared/lib';
import { fakeDataEmployees } from './fakeData';

export const useEmployees = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const data = fakeDataEmployees;
  return {
    employeesItems: data,
    isMobile,
    isTablet,
  };
};
