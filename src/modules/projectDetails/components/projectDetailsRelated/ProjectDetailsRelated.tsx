import styles from './ProjectDetailsRelated.module.scss';
import { useTranslation } from 'react-i18next';
// import { ProjectsList } from '@/modules/projects';
import { Button, Container, Typography } from '@/shared/ui';
import { ProjectsList } from '@/components';
import { useProjects } from '@/modules/projects/projectsMain/model';

export const ProjectDetailsRelated = () => {
  const { t } = useTranslation();
  const { projects } = useProjects();

  if (projects.length > 0) {
    return (
      <section className={styles['related-projects']}>
        <Container>
          <div className={styles['related-projects__title']}>
            <Typography color='brown' variant='h2' weight='semibold'>
              {t('projectDetails.related')}
            </Typography>
            <Button type='readMore' />
          </div>
          <ProjectsList projects={projects} />
        </Container>
      </section>
    );
  }
};
