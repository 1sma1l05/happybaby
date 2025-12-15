import styles from './AboutEmployees.module.scss';
import { SliderSecondary } from '../../../../shared/ui/sliderSecondary/SliderSecondary';
import { Container, Typography } from '@/shared/ui';
import { SliderCardTertiary } from '@/shared/ui/SliderCardTertiary/SliderCardTertiary';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';

const fakeDataEmployees = [
  {
    id: 0,
    title: 'John Smith',
    text: 'CEO',
  },
  {
    id: 1,
    title: 'Arsa Ismail',
    text: 'Programmer',
  },
  {
    id: 3,
    title: 'John Smith',
    text: 'CEO',
  },
  {
    id: 4,
    title: 'John Smith',
    text: 'CEO',
  },
  {
    id: 5,
    title: 'John Smith',
    text: 'CEO',
  },
];

export const AboutEmployees = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  return (
    <section className={styles['employees']}>
      <Container className={styles['employees__container']}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['employees__title']}>
          Сотрудники
        </Typography>
        <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
          {fakeDataEmployees.map((item) => (
            <SliderCardTertiary {...item} key={item.id} />
          ))}
        </SliderSecondary>
      </Container>
    </section>
  );
};
