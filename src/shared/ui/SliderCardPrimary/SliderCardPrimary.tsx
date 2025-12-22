import styles from './SliderCardPrimary.module.scss';
import { SliderCardPrimaryType } from '@/shared/types';
import { Button, Typography } from '@/shared/ui';

export const SliderCardPrimary = ({ image, title }: SliderCardPrimaryType) => {
  return (
    <div className={styles['slider-card']}>
      <div className={styles['slider-card__background-wrapper']}>
        <img src={image} alt='image' className={styles['slider-card__background']} />
      </div>
      <Typography color='white-100' variant='h4' weight='bold' className={styles['slider-card__title']}>
        {title}
      </Typography>
      <Button type='details' className={styles['slider-card__button']} />
    </div>
  );
};
