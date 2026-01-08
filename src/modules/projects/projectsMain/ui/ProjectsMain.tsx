import styles from './ProjectsMain.module.scss';
import { useProjects } from '../model';
import { ProjectsList } from '@/components';
import { Button, Container } from '@/shared/ui';

export const ProjectsMain = () => {
  const { projects } = useProjects();

  return (
    <section className={styles['projects-list']}>
      <Container>
        <ProjectsList projects={projects} />
        <Button type='showMore' className={styles['projects-list__button']} fullWidth />
      </Container>
    </section>
  );
};
