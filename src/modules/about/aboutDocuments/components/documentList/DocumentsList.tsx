import styles from './Documents.module.scss';
import { useAboutDocuments } from '../../model';
import { DocItem } from '@/components';

export const DocumentsList = () => {
  const { documentsList } = useAboutDocuments();
  return (
    <div className={styles['documents-list']}>
      {documentsList.map((item) => (
        <DocItem key={item.id} documentsItem={item} />
      ))}
    </div>
  );
};
