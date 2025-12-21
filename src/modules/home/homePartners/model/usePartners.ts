import { useMediaQuery, breakpoints } from '@/shared/lib';
import { fakeDataPartners } from './fakeData';

export const usePartners = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const data = fakeDataPartners;

  return {
    partnersItems: data,
    isMobile,
    isTablet,
  };
};
