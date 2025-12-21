import { breakpoints, useMediaQuery } from '@/shared/lib';
import { fakeDataProjectDetailsFundraising } from './fakeData';

export const useProjectDetailsFundraising = () => {
  const data = fakeDataProjectDetailsFundraising;
  const isTablet = useMediaQuery(breakpoints.tablet);
  return {
    data,
    isTablet,
  };
};
