import styles from './AboutDocuments.module.scss';
import { useAboutDocuments } from '../model';
import { DocumentsList } from '../components';
import { Container, Typography } from '@/shared/ui';

export const AboutDocuments = () => {
  const { t, documentsList } = useAboutDocuments();

  if (documentsList.length > 0) {
    return (
      <section className={styles['about-documents']}>
        <Container>
          <Typography
            color='brown'
            variant='h2'
            weight='bold'
            className={styles['about-documents__title']}>
            {t('about.docs')}
          </Typography>
          <DocumentsList />
        </Container>
      </section>
    );
  }
};
