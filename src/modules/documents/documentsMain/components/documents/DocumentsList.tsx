import styles from './Documents.module.scss';
import { useDocuments } from '../../model';
import { DocumentsItem } from './DocumentsItem';

export const DocumentsList = () => {
    const { documentsList } = useDocuments();
    return (
        <div className={styles['documents-list']}>
            {documentsList.map(item => <DocumentsItem key={item.id} documentsItem={item} />)}
        </div>
    );
};
