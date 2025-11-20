import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './SliderSecondary.module.scss';
import { SliderSecondaryProps } from '../types/types';
import Slider from 'react-slick';
import { FC } from 'react';
import classNames from 'classnames';
import { IconArrow } from '@/shared/assets';
import { SliderCardSecondary } from '@/entities';

export const SliderSecondary: FC<SliderSecondaryProps> = ({ className }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <IconArrow direction='left' />,
    nextArrow: <IconArrow direction='right' />,
  };

  const arrData = [
    'Friends of Hope FHI',
    'Чуйская областная администрация',
    'Мэрия г. Кант',
    'Ысык-Атинская районная администрация',
    'Friends of Hope FHI',
    'Чуйская областная администрация',
    'Мэрия г. Кант',
    'Ысык-Атинская районная администрация',
  ];

  return (
    <Slider {...settings} className={classNames(styles['slider'], className)}>
      {arrData.map((item) => (
        <SliderCardSecondary title={item} />
      ))}
    </Slider>
  );
};
