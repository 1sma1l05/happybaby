import styles from './RelatedProjects.module.scss';
import { fakeDataProjects } from '../../model/fakeDatas';
import { Button, Container, ProjectsList, Typography } from '@/shared/ui';

export const RelatedProjects = () => {
  return (
    <section className={styles['related-projects']}>
      <Container>
        <div className={styles['related-projects__title']}>
          <Typography color='brown' variant='h2' weight='semibold'>
            Вам может быть интересно
          </Typography>
          <Button type='readMore' />
        </div>
        <ProjectsList projects={fakeDataProjects} />
      </Container>
    </section>
  );
};
