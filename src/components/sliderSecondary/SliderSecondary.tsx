import styles from './SliderSecondary.module.scss';
import { FC, ReactNode } from 'react';
import classNames from 'classnames';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { IconCircleArrowBig } from '@/shared/assets';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export interface SliderSecondaryProps {
  slidesToShow?: number;
  centerPadding?: string;
  children: ReactNode;
  className?: string;
}

export const SliderSecondary: FC<SliderSecondaryProps> = ({ children, className, slidesToShow = 1, centerPadding = '0px' }) => {
  const isMobile = useMediaQuery(breakpoints.mobile);

  const settingsMobile = {
    centerPadding: centerPadding,
    centerMode: true,
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    ...(isMobile && settingsMobile),
    ...(!isMobile && {
      prevArrow: <IconCircleArrowBig direction='left' />,
      nextArrow: <IconCircleArrowBig direction='right' />,
    }),
  };
  return (
    <Slider {...settings} className={classNames(styles['slider'], className)}>
      {children}
    </Slider>
  );
};
