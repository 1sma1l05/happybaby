import styles from './Documents.module.scss';
import { Typography } from '@/shared/ui';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';
import { DocumentsItemType, useAboutDocuments } from '../../model';

export interface DocumentsItemProps {
    documentsItem: DocumentsItemType
}

export const DocumentsItem = ({ documentsItem }: DocumentsItemProps) => {
    const { tField } = useAboutDocuments();
    const title = tField(documentsItem, 'title');
    return (
        <div className={styles['documents-item']}>
            <Typography color='gray-950' variant='h5' weight='bold' className={styles['documents-item__title']}>
                {title}
            </Typography>
            <IconDownloadCircle className={styles['documents-item__icon']} />
        </div>
    );
};

