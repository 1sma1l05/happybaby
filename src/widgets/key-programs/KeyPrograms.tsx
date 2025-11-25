import styles from './KeyPrograms.module.scss';
import { SliderPrimary } from '../slider-primary/view/SliderPrimary';
import { FC } from 'react';
import { Container, Typography } from '@/shared/ui';

export const KeyPrograms: FC = () => {
  return (
    <section className={styles['key-programs']}>
      <Container className={styles['key-programs__container']}>
        <Typography
          variant='h2'
          weight='bold'
          className={styles['key-programs__title']}
        >
          Ключевые программы
        </Typography>
        <SliderPrimary className={styles['key-programs__slider']} />
      </Container>
    </section>
  );
};
