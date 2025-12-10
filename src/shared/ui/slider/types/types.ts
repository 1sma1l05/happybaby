import { ReactNode } from 'react';

export interface CustomSliderProps {
  infinite?: boolean;
  speed?: number;
  slidesToShow?: number;
  slidesToScroll?: number;
  autoplay?: boolean;
  autoplaySpeed?: number;
  centerPadding?: string;
  pauseOnHover?: boolean;
  className?: string;
  children: ReactNode;
}
