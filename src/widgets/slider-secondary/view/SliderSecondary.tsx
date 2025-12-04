import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './SliderSecondary.module.scss';
import { SliderSecondaryProps } from '../types/types';
import Slider from 'react-slick';
import { FC } from 'react';
import classNames from 'classnames';
import { IconCircleArrowBig } from '@/shared/assets';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';

export const SliderSecondary: FC<SliderSecondaryProps> = ({ slidesToShow, children, centerPadding, className }) => {
  const isMobile = useMediaQuery(breakpoints.mobile);

  const settingsMobile = {
    centerPadding: centerPadding,
    centerMode: true,
  }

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
    })
  };
  return (
    <Slider {...settings} className={classNames(styles['slider'], className)}>
      {children}
    </Slider>
  );
};
