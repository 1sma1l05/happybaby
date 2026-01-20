import styles from './ProjectDetailsMedical.module.scss';
import { Container } from '@/shared/ui';
import { IsDocument } from '@/modules/projectDetails/model';
import { MedicalList } from '../components';

interface ProjectDetailsMedicalProps {
  medicalList: IsDocument[];
}

export const ProjectDetailsMedical = ({ medicalList }: ProjectDetailsMedicalProps) => {
  if (medicalList.length === 0) return;
  return (
    <section className={styles['medical-conclusion-slider']}>
      <Container>
        <MedicalList medicalList={medicalList} />
      </Container>
    </section>
  );
};
