import styles from './CardSecondary.module.scss';
import { Typography } from '../typography/view/Typography';
import { Button } from '../button/view/Button';
import { NewsCardType } from '@/shared/types';

interface CardSecondaryProps {
  item: NewsCardType;
  onClick?: () => void;
}

export const CardSecondary = ({ item, onClick }: CardSecondaryProps) => {
  return (
    <div className={styles['card-secondary']} onClick={onClick}>
      <div className={styles['card-secondary__image']}>
        <img src={item.image} alt='image' />
      </div>
      <Typography color='gray-950' variant='h4' weight='medium' className={styles['card-secondary__title']}>
        {item.title}
      </Typography>
      <Typography color='gray-950' variant='h5' weight='regular' className={styles['card-secondary__description']}>
        {item.description}
      </Typography>
      <Typography color='gray-950' variant='bodyText' weight='medium' className={styles['card-secondary__date']}>
        {item.date}
      </Typography>
      <Button type='readMore' className={styles['card-secondary__button']} />
    </div>
  );
};
