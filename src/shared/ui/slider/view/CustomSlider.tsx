import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './CustomSlider.module.scss';
import { CustomSliderProps } from '../types/types';
import Slider from 'react-slick';
import { FC } from 'react';
import classNames from 'classnames';
import { IconCircleArrowBig } from '@/shared/assets';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';

export const CustomSlider: FC<CustomSliderProps> = ({
  infinite = true,
  speed = 500,
  slidesToShow = 3,
  slidesToScroll = 1,
  autoplay = true,
  autoplaySpeed = 3000,
  centerPadding = '60px',
  pauseOnHover = true,
  className,
  children,
}) => {
  const isMobile = useMediaQuery(breakpoints.mobile);

  const settingsMobile = {
    centerPadding: centerPadding,
    centerMode: true,
  };

  const settings = {
    dots: false,
    infinite,
    speed,
    slidesToShow,
    slidesToScroll,
    autoplay,
    autoplaySpeed,
    pauseOnHover,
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
