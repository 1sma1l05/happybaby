import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './SliderPrimary.module.scss';
import Slider from 'react-slick';
import { FC, ReactNode } from 'react';
import classNames from 'classnames';
import { IconCircleArrowBig } from '@/shared/assets';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib';

export interface SliderPrimaryProps {
  className?: string;
  children: ReactNode;
}

export const SliderPrimary: FC<SliderPrimaryProps> = ({ className, children }) => {
  const isTablet = useMediaQuery(breakpoints.tablet);
  const isMobile = useMediaQuery(breakpoints.mobile);

  const slidesToShow = isMobile ? 1 : isTablet ? 2 : 3;

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <IconCircleArrowBig direction="left" />,
    nextArrow: <IconCircleArrowBig direction="right" />,
  };

  return (
    <Slider {...settings} className={classNames(styles['slider'], className)}>
      {children}
    </Slider>
  );
};
