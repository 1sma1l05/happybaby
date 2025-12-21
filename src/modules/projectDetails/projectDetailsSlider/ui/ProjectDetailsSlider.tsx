import styles from './ProjectDetailsSlider.module.scss';
import { SliderItems } from '../components';
import { Container } from '@/shared/ui';

export const ProjectDetailsSlider = () => {
  return (
    <section className={styles['project-details-slider']}>
      <Container>
        <SliderItems />
      </Container>
    </section>
  );
};
