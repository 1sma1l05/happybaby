import styles from './SliderCardSecondary.module.scss';
import { Partner } from '@/modules/home/model/types';
import { Typography } from '../typography/view/Typography';

export const SliderCardSecondary = ({ title, logo }: Partner) => {
  return (
    <div className={styles['slider-card']}>
      <div className={styles['slider-card__img']}>
        <img src={logo} alt='img' />
      </div>
      <Typography color='gray-950' variant='h4' weight='semibold' className={styles['slider-card__title']}>{title}</Typography>
    </div>
  );
};
