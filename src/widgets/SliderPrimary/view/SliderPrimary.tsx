import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './SliderPrimary.module.scss';
import { SliderPrimaryProps } from '../types/types';
import Slider from 'react-slick';
import { FC } from 'react';
import classNames from 'classnames';
import { IconArrow } from '@/shared/assets';
import { SliderCardPrimary } from '@/entities';

export const SliderPrimary: FC<SliderPrimaryProps> = ({ className }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <IconArrow direction='left' />,
    nextArrow: <IconArrow direction='right' />,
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
