import styles from './ProjectsMain.module.scss';
import { useProjects } from '../model';
import { Container } from '@/shared/ui';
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
