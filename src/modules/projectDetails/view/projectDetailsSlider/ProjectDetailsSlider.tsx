import styles from './ProjectDetailsSlider.module.scss';
import { Container, SliderCardTertiary, SliderSecondary } from '@/shared/ui';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const ProjectDetailsSlider = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  return (
    <section className={styles['project-details-slider']}>
      <Container>
        <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
          {Array.from({ length: 6 }, (_, i) => (
            <SliderCardTertiary key={i} id={i} />
          ))}
        </SliderSecondary>
      </Container>
    </section>
  );
};
