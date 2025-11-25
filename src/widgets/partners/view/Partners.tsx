import styles from './Partners.module.scss';
import { FC } from 'react';
import { Container, Typography } from '@/shared/ui';
import { SliderSecondary } from '@/widgets/slider-secondary/view/SliderSecondary';

export const Partners: FC = () => {
  return (
    <section className={styles.partners}>
      <Container className={styles.partners__container}>
        <Typography
          variant='h2'
          weight='bold'
          className={styles.partners__title}
        >
          Партнеры
        </Typography>
        <SliderSecondary className={styles.partners__slider} />
      </Container>
    </section>
  );
};
