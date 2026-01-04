import styles from './AboutFoundationDocuments.module.scss';
import { useFoundationDocuments } from '../model';
import { Container, Typography } from '@/shared/ui';
import { DownloadList } from '@/components';

export const AboutFoundationDocuments = () => {
  const { foundationDocumentsItems } = useFoundationDocuments();
  const { t } = useFoundationDocuments();
  return (
    <section className={styles['foundation-documents']}>
      <Container className={styles['foundation-documents__container']}>
        <Typography color='brown' variant='h2' weight='bold' className={styles['foundation-documents__title']}>
          {t('about.foundingDocuments')}
        </Typography>
        <DownloadList downloadList={foundationDocumentsItems} />
      </Container>
    </section>
  );
};
