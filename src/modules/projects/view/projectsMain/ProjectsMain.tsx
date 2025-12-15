import styles from './ProjectsMain.module.scss';
import { fakeDataProjects } from '../../model/fakeDatas';
import { Container, ProjectsList } from '@/shared/ui';

export const ProjectsMain = () => {
  return (
    <section className={styles['projects-main']}>
      <Container>
        <ProjectsList projects={fakeDataProjects} />
      </Container>
    </section>
  );
};
