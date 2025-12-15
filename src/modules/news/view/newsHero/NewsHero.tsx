import styles from './NewsHero.module.scss';
import { Container, Typography } from '@/shared/ui';

export const NewsHero = () => {
  return (
    <section className={styles['news-hero']}>
      <Container>
        <Typography color='white-100' variant='h1' weight='bold' className={styles['news-hero__title']}>
          Новости
        </Typography>
      </Container>
    </section>
  );
};
