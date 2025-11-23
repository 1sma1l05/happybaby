import styles from './NotFoundPage.module.scss';
import { Button, Container, Typography } from '@/shared/ui';

export const NotFoundPage = () => {
  return (
    <div className={styles['not-found']}>
      <Container className={styles['not-found__container']}>
        <div className={styles['not-found__content']}>
          <Typography variant='h2' className={styles['not-found__status-code']}>
            404
          </Typography>
          <Typography variant='h3' className={styles['not-found__title']}>
            Кажется, вы свернули не туда…
          </Typography>
          <Typography>
            Страница, которую вы ищете, затерялась среди деревьев.Но не
            переживайте — мы поможем вам выбраться.
          </Typography>
          <Button type='goHome' />
        </div>
      </Container>
    </div>
  );
};
