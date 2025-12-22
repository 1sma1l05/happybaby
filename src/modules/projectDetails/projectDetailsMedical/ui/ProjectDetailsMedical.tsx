import styles from './ProjectDetailsMedical.module.scss';
import { MedicalItems } from '../components';
import { Container } from '@/shared/ui';

export const ProjectDetailsMedical = () => {
  return (
    <section className={styles['medical-conclusion-slider']}>
      <Container>
        <MedicalItems />
      </Container>
    </section>
  );
};
