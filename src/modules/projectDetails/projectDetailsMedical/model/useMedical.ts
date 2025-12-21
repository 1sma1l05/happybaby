import { breakpoints, useMediaQuery } from '@/shared/lib';
import { fakeDataProjectDetailsMedical } from './fakeData';

export const useMedical = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const data = fakeDataProjectDetailsMedical;
  return {
    medicalItems: data,
    isMobile,
    isTablet,
  };
};
