import styles from './ProjectsMain.module.scss';
import { useProjects } from '../model';
import { ProjectsList } from '@/components';
import { Button, Container } from '@/shared/ui';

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
