import styles from './MedicalConclusionSlider.module.scss';
import { Container, SliderSecondary } from '@/shared/ui';
import { breakpoints, useMediaQuery } from '@/shared/lib';

const fakeDataMedicalConclusionSlider = [
  'https://static2.banki.ru/ugc/84/55/01/64/spravka-003-v-u_blank.png',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-4Z3R3ucropYgxQVURXl6ZYys7ihBhqsrA&s',
  'https://medosmotr-rostov.ru/images/new-samples-2020-07-30/03-01-1600.jpg',
];

export const MedicalConclusionSlider = () => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);

  return (
    <section className={styles['medical-conclusion-slider']}>
      <Container>
        <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
          {fakeDataMedicalConclusionSlider.map((item, index) => (
            <div className={styles['medical-conclusion-slider__image']} key={index}>
              <img src={item} alt='image' />
            </div>
          ))}
        </SliderSecondary>
      </Container>
    </section>
  );
};
