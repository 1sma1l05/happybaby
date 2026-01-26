import styles from './DocumentsMain.module.scss';
import { useDocuments } from '../model';
import { DocumentsList } from '../components';
import { Container } from '@/shared/ui';
import emptyStateReports from '@/shared/assets/images/empty-state-reports.jpg';

export const DocumentsMain = () => {
  const { documentsList } = useDocuments();

  return (
    <div className={styles['documents-main']}>
      <Container>
        {documentsList.length > 0 ? (
          <DocumentsList />
        ) : (
          <div className={styles['documents-main__empty-state-image']}>
            <img src={emptyStateReports} alt='image' />
          </div>
        )}
      </Container>
    </div>
  );
};
