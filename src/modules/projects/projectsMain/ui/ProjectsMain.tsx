import styles from './ProjectsMain.module.scss';
import { Container } from '@/shared/ui';
import { useProjects } from '../model';
import { ProjectsList } from '@/components';

export const ProjectsMain = () => {
  const { projects } = useProjects();
  return (
    <section className={styles['projects-main']}>
      <Container>
        <ProjectsList projects={projects} />
      </Container>
    </section>
  );
};
