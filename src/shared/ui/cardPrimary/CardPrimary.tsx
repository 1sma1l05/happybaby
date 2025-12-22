import styles from './CardPrimary.module.scss';
import { useNavigate } from 'react-router-dom';
import type { CardPrimaryType } from '@/shared/types';
import { Typography, Button } from '@/shared/ui';

export const CardPrimary = ({ id, image, title, description }: CardPrimaryType) => {
  const navigate = useNavigate();

  const navigateToProjectsDetails = () => {
    navigate(`/projects/${String(id)}`);
  };

  return (
    <div className={styles['card-primary']} onClick={navigateToProjectsDetails}>
      <div className={styles['card-primary__image']}>
        <img src={image} alt='image' />
      </div>
      <Typography color='gray-950' variant='h4' weight='semibold' className={styles['card-primary__title']}>
        {title}
      </Typography>
      <Typography color='gray-950' variant='h5' weight='regular' className={styles['card-primary__text']}>
        {description}
      </Typography>
      <Button type='details' className={styles['card-primary__button']} />
    </div>
  );
};
