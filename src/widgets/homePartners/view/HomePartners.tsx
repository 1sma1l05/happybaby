import styles from './HomePartners.module.scss';
import { Container, Typography } from '@/shared/ui';
import { SliderSecondary } from '@/widgets/slider-secondary/view/SliderSecondary';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';
import { SliderCardSecondary } from '@/entities';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';

export const HomePartners = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const arrData = ['Friends of Hope FHI', 'Чуйская областная администрация', 'Мэрия г. Кант', 'Ысык-Атинская районная администрация', 'Friends of Hope FHI', 'Чуйская областная администрация', 'Мэрия г. Кант', 'Ысык-Атинская районная администрация'];
  return (
    <section className={styles.partners}>
      <Container className={styles.partners__container}>
        <Typography variant={useResponsiveVariant('h2', 'h2', 'h2')} weight='bold' className={styles.partners__title}>
          Партнеры
        </Typography>
        <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 4} centerPadding='70px' className={styles.partners__slider}>
          {arrData.map((item) => (
            <SliderCardSecondary title={item} />
          ))}
        </SliderSecondary>
      </Container>
    </section>
  );
};
