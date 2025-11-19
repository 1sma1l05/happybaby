import styles from './SliderCardSecondary.module.scss';
import { SliderCardSecondaryProps } from '../types/types';
import FakeLogoSlider from '../../../shared/assets/logos/FakeLogoSlider.jpg';
import { FC } from 'react';
import classNames from 'classnames';
import { Image, Typography } from '@/shared/ui';

export const SliderCardSecondary: FC<SliderCardSecondaryProps> = ({
  title,
  className,
}) => {
  return (
    <div className={classNames(styles['slider-card'], className)}>
      <div className={styles['slider-card__img']}>
        <Image src={FakeLogoSlider} alt='img' />
      </div>
      <Typography variant='h5' className={styles['slider-card__title']}>
        {title}
      </Typography>
    </div>
  );
};
