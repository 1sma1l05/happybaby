import styles from './ProjectsMain.module.scss';
import { useProjects } from '../model';
import { Container } from '@/shared/ui';
import { ProjectsList } from '@/components';
import emptyStateProjects from '@/shared/assets/images/empty-state-projects.jpg';

export const ProjectsMain = () => {
  const { projects } = useProjects();
  return (
    <section className={styles['projects']}>
      <Container>
        {projects.length > 0 ? (
          <ProjectsList projects={projects} />
        ) : (
          <div className={styles['projects__empty-state-image']}>
            <img src={emptyStateProjects} alt='image' />
          </div>
        )}
      </Container>
    </section>
  );
};
