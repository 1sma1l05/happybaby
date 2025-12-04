import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './SliderPrimary.module.scss';
import { SliderPrimaryProps } from '../types/types';
import Slider from 'react-slick';
import { FC } from 'react';
import classNames from 'classnames';
import { SliderCardPrimary } from '@/entities';
import { IconCircleArrowBig } from '@/shared/assets';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';

export const SliderPrimary: FC<SliderPrimaryProps> = ({ className }) => {
  const isTablet = useMediaQuery(breakpoints.tablet);
  const isMpbile = useMediaQuery(breakpoints.mobile);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: isMpbile ? 1 : isTablet ? 2 : 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <IconCircleArrowBig direction='left' />,
    nextArrow: <IconCircleArrowBig direction='right' />,
  };
  return (
    <Slider {...settings} className={classNames(styles['slider'], className)}>
      <SliderCardPrimary />
      <SliderCardPrimary />
      <SliderCardPrimary />
      <SliderCardPrimary />
    </Slider>
  );
};
