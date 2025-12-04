import styles from './HomeKeyPrograms.module.scss';
import { SliderPrimary } from '../slider-primary/view/SliderPrimary';
import { Container, Typography } from '@/shared/ui';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { SliderCardPrimary } from '@/entities';

export const HomeKeyPrograms = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);

  return (
    <section className={styles['key-programs']}>
      <Container className={styles['key-programs__container']}>
        <Typography variant={useResponsiveVariant('h2', 'h2', 'h2')} weight='bold' className={styles['key-programs__title']}>
          Ключевые программы
        </Typography>
        {
          isMobile ? <div className={styles['key-programs__cards-primary']}>
            <SliderCardPrimary />
            <SliderCardPrimary />
            <SliderCardPrimary />
            <SliderCardPrimary />
          </div>
            :
            <SliderPrimary className={styles['key-programs__slider']} />
        }
      </Container>
    </section>
  );
};
