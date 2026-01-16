import styles from './AboutDocuments.module.scss';
import { useAboutDocuments } from '../model';
import { Container, Typography } from '@/shared/ui';
import { DocumentsList } from '../components';

export const AboutDocuments = () => {
  const { t } = useAboutDocuments();
  return (
    <section className={styles['about-documents']}>
      <Container>
        <Typography color='brown' variant='h2' weight='bold' className={styles['about-documents__title']}>
          {t('about.docs')}
        </Typography>
        <DocumentsList />
      </Container>
    </section>
  );
};
