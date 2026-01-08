import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './Carusel.module.scss';
import Slider from 'react-slick';
import classNames from 'classnames';
import { FC, ReactNode } from 'react';
import { IconCircleArrowBig } from '@/shared/assets';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export interface CaruselProps {
  slidesToShow?: number;
  centerPadding?: string;
  children: ReactNode;
  className?: string;
}

export const Carusel: FC<CaruselProps> = ({ slidesToShow, className, centerPadding, children }) => {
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
