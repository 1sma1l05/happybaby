import styles from './DocumentsPage.module.scss';
import { DocumentsHero, DocumentsMain } from '@/modules/documents';

export const DocumentsPage = () => {
  return (
    <div className={styles['documents-page']}>
      <DocumentsHero />
      <DocumentsMain />
    </div>
  );
};
