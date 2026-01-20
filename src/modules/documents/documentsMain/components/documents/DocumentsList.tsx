import styles from './Documents.module.scss';
import { useDocuments } from '../../model';
import { DocItem } from '@/components';

export const DocumentsList = () => {
  const { documentsList } = useDocuments();
  return (
    <div className={styles['documents-list']}>
      {documentsList.map((item) => (
        <DocItem key={item.id} documentsItem={item} />
      ))}
    </div>
  );
};
