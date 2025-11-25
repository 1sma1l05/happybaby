import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './SliderPrimary.module.scss';
import { SliderPrimaryProps } from '../types/types';
import Slider from 'react-slick';
import { FC } from 'react';
import classNames from 'classnames';
import { SliderCardPrimary } from '@/entities';
import { IconCircleArrowBig } from '@/shared/assets';

export const SliderPrimary: FC<SliderPrimaryProps> = ({ className }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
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
