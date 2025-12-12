import styles from './SliderCardPrimary.module.scss';
import { Button, Typography } from '@/shared/ui';

export interface SliderCardPrimaryProps {
  id: number;
  title?: string;
  image?: string;
}

export const SliderCardPrimary = ({ id, title, image }: SliderCardPrimaryProps) => {
  return (
    <div className={styles['slider-card']}>
      <div className={styles['slider-card__background-wrapper']}>
        <img src={image} alt='image' className={styles['slider-card__background']} />
      </div>
      <Typography color='white-100' variant='h4' weight='bold' className={styles['slider-card__title']}>{title}</Typography>
      <Button type='details' className={styles['slider-card__button']} />
    </div>
  );
};
