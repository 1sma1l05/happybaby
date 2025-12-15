import styles from './CardPrimary.module.scss';
import { useNavigate } from 'react-router-dom';
import { Button, Typography } from '@/shared/ui';
import { Project } from '@/shared/types/project';

export const CardPrimary = ({ id, title, description }: Project) => {
  const navigate = useNavigate();

  const navigateToProjectsDetails = () => {
    navigate(`/projects/${String(id)}`);
  };

  return (
    <div className={styles['card-primary']} onClick={navigateToProjectsDetails}>
      <div className={styles['card-primary__image']}>
        <img src='https://st5.depositphotos.com/62628780/72845/i/450/depositphotos_728450472-stock-photo-happy-kids-laying-circle-mat.jpg' alt='image' />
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
