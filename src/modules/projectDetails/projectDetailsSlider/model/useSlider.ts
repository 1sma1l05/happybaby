import { breakpoints, useMediaQuery } from '@/shared/lib';
import { fakeDataProjectDetailsSlider } from './fakeData';

export const useSlider = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const data = fakeDataProjectDetailsSlider;
  return {
    sliderItems: data,
    isMobile,
    isTablet,
  };
};
