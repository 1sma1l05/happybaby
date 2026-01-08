import styles from './ProjectDetailsRelated.module.scss';
import { useRelatedProjects } from '../model/useRelatedProjects';
// import { ProjectsList } from '@/modules/projects';
import { Button, Container, Typography } from '@/shared/ui';

export const ProjectDetailsRelated = () => {
  const { data, t } = useRelatedProjects();
  return (
    <section className={styles['related-projects']}>
      <Container>
        <div className={styles['related-projects__title']}>
          <Typography color='brown' variant='h2' weight='semibold'>
            {t('projectDetails.related')}
          </Typography>
          <Button type='readMore' />
        </div>
        {/* <ProjectsList projects={data} /> */}
      </Container>
    </section>
  );
};
