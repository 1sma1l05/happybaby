import styles from './NotFoundPage.module.scss';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Typography } from '@/shared/ui';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles['not-found']}>
      <Container className={styles['not-found__container']}>
        <div className={styles['not-found__content']}>
          <Typography
            variant='h2'
            weight='bold'
            className={styles['not-found__status-code']}
          >
            404
          </Typography>
          <Typography
            variant='h3'
            weight='bold'
            className={styles['not-found__title']}
          >
            Кажется, вы свернули не туда…
          </Typography>
          <Typography
            variant='h4'
            weight='medium'
            className={styles['not-found__text']}
          >
            Страница, которую вы ищете, затерялась среди деревьев.Но не
            переживайте — мы поможем вам выбраться.
          </Typography>
          <Button
            type='goHome'
            onClick={() => navigate('/')}
            className={styles['not-found__button']}
          />
        </div>
      </Container>
    </div>
  );
};
