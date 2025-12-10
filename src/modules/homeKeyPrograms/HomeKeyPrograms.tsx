import styles from './HomeKeyPrograms.module.scss';
import { Container, Typography } from '@/shared/ui';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { SliderCardPrimary } from '@/entities';
import { CustomSlider } from '@/shared/ui/slider/view/CustomSlider';

export const HomeKeyPrograms = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  return (
    <section className={styles['key-programs']}>
      <Container className={styles['key-programs__container']}>
        <Typography variant={useResponsiveVariant('h2', 'h2', 'h2')} weight='bold' className={styles['key-programs__title']}>
          Ключевые программы
        </Typography>
        <CustomSlider slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} className=''>
          <SliderCardPrimary />
          <SliderCardPrimary />
          <SliderCardPrimary />
          <SliderCardPrimary />
        </CustomSlider>
      </Container>
    </section>
  );
};
