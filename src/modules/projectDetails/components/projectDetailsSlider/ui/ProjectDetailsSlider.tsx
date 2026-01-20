import styles from './ProjectDetailsSlider.module.scss';
import { Container } from '@/shared/ui';
import { PhotoList } from '../components';
import { ProjectDetailsMediaType } from '../model';

interface ProjectDetailsSliderProps {
  projectDetailsMedia: ProjectDetailsMediaType[]
}

export const ProjectDetailsSlider = ({ projectDetailsMedia }: ProjectDetailsSliderProps) => {
  return (
    <section className={styles['project-details-slider']}>
      <Container>
        <PhotoList projectDetailsMedia={projectDetailsMedia} />
      </Container>
    </section>
  );
};
