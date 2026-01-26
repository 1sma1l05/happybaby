import styles from './ProjectDetailsSlider.module.scss';
import { PhotoList } from '../components';
import { ProjectDetailsMediaType } from '../model';
import { Container } from '@/shared/ui';

interface ProjectDetailsSliderProps {
  projectDetailsMedia: ProjectDetailsMediaType[];
}

export const ProjectDetailsSlider = ({ projectDetailsMedia }: ProjectDetailsSliderProps) => {
  if (projectDetailsMedia.length > 0) {
    return (
      <section className={styles['project-details-slider']}>
        <Container>
          <PhotoList projectDetailsMedia={projectDetailsMedia} />
        </Container>
      </section>
    );
  }
};
