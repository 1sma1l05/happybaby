import styles from './Documents.module.scss';
import { DocumentsItem } from './DocumentsItem';
import { useAboutDocuments } from '../../model';

export const DocumentsList = () => {
    const { documentsList } = useAboutDocuments();
    return (
        <div className={styles['documents-list']}>
            {documentsList.map(item => <DocumentsItem key={item.id} documentsItem={item} />)}
        </div>
    );
};

