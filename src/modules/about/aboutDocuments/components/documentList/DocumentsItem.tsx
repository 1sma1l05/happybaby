import styles from './Documents.module.scss';
import { Typography } from '@/shared/ui';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';
import { DocumentsItemType, useAboutDocuments } from '../../model';

export interface DocumentsItemProps {
    documentsItem: DocumentsItemType
}

export const DocumentsItem = ({ documentsItem }: DocumentsItemProps) => {
    const { file, open_in_new_tab } = documentsItem;
    const { tField } = useAboutDocuments();
    const title = tField(documentsItem, 'title');

    const handleClick = () => {
        if (!file) return;

        if (open_in_new_tab) {
            window.open(file, '_blank', 'noopener,noreferrer');
        } else {
            const link = document.createElement('a');
            link.href = file;
            link.download = file.split('/').pop() || 'document.pdf'; // имя файла
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <div className={styles['documents-item']}>
            <Typography
                color='gray-950'
                variant='h5'
                weight='bold'
                className={styles['documents-item__title']}
            >
                {title}
            </Typography>

            <IconDownloadCircle
                className={styles['documents-item__icon']}
                onClick={handleClick}
            />
        </div>
    );
};