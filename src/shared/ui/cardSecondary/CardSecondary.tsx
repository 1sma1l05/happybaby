import styles from './CardSecondary.module.scss';
import { Typography } from '../typography/view/Typography';
import { Button } from '../button/view/Button';
import { NewsCardType } from '@/shared/types';

interface CardSecondaryProps {
  newsCard: NewsCardType;
  onClick?: () => void;
}

export const CardSecondary = ({ newsCard, onClick }: CardSecondaryProps) => {
  return (
    <div className={styles['card-secondary']} onClick={onClick}>
      <div className={styles['card-secondary__image']}>
        <img src={newsCard.image} alt='image' />
      </div>
      <Typography color='gray-950' variant='h4' weight='medium' className={styles['card-secondary__title']}>
        {newsCard.title}
      </Typography>
      <Typography color='gray-950' variant='h5' weight='regular' className={styles['card-secondary__description']}>
        {newsCard.description}
      </Typography>
      <Typography color='gray-950' variant='bodyText' weight='medium' className={styles['card-secondary__date']}>
        {newsCard.date}
      </Typography>
      <Button type='readMore' className={styles['card-secondary__button']} />
    </div>
  );
};
