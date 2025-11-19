import styles from './SliderCardPrimary.module.scss';
import { SliderCardPrimaryProps } from '../types/types';
import { FC } from 'react';
import classNames from 'classnames';
import { Button, Image, Typography } from '@/shared/ui';

export const SliderCardPrimary: FC<SliderCardPrimaryProps> = ({
  className,
}) => {
  return (
    <div className={classNames(styles['slider-card'], className)}>
      <div className={styles['slider-card__background-wrapper']}>
        <Image
          src='https://www.pre-ambula.ru/upload/iblock/7be/f7i45n5ynxu3tzhx7c9a2njy5tgd2ucw.jpg'
          alt='img'
          className={styles['slider-card__background']}
        />
      </div>
      <Typography variant='h5' className={styles['slider-card__title']}>
        Семейная поддержка и гуманитарная помощь
      </Typography>
      <Button
        type='details'
        onClick={() => console.log('arsa')}
        className={styles['slider-card__button']}
      />
    </div>
  );
};
