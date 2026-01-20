import styles from './DocumentsMain.module.scss';
import { DocumentsList } from '../components';
import { Container } from '@/shared/ui';

export const DocumentsMain = () => {
  return (
    <div className={styles['documents-main']}>
      <Container>
        <DocumentsList />
      </Container>
    </div>
  );
};
