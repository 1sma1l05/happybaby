import styles from './SliderCardSecondary.module.scss';
import { SliderCardSecondaryProps } from '../types/types';
import FakeLogoSlider from '../../../shared/assets/images/fakeLogoSlider.jpg';
import { FC } from 'react';
import classNames from 'classnames';
import { Typography } from '@/shared/ui';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';

export const SliderCardSecondary: FC<SliderCardSecondaryProps> = ({ title, className }) => {
  return (
    <div className={classNames(styles['slider-card'], className)}>
      <div className={styles['slider-card__img']}>
        <img src={FakeLogoSlider} alt='img' />
      </div>
      <Typography variant={useResponsiveVariant('h5', 'textBlock', 'sectionTitle')} weight='semibold' className={styles['slider-card__title']}>
        {title}
      </Typography>
    </div>
  );
};
