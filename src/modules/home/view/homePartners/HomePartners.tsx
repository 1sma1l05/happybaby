import styles from './HomePartners.module.scss';
import { Container, Typography } from '@/shared/ui';
import { SliderSecondary } from '@/shared/ui/sliderSecondary/SliderSecondary';
import { SliderCardSecondary } from '@/shared/ui';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { Partner } from '../../model/types';

interface HomePartnersProps {
  partners: Partner[];
}

export const HomePartners = ({ partners }: HomePartnersProps) => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  return (
    <section className={styles['partners']}>
      <Container className={styles['partners__container']}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['partners__title']}>
          Партнеры
        </Typography>
        <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 4} centerPadding='60px' className={styles['partners__slider']}>
          {partners.map(item => (
            <SliderCardSecondary key={item.id} {...item} />
          ))}
        </SliderSecondary>
      </Container>
    </section>
  );
};
