import styles from './HomePartners.module.scss';
import { PartnersItems } from '../components';
import { Container, Typography } from '@/shared/ui';

export const HomePartners = () => {
  return (
    <section className={styles['partners']}>
      <Container className={styles['partners__container']}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['partners__title']}>
          Партнеры
        </Typography>
        <PartnersItems />
      </Container>
    </section>
  );
};
