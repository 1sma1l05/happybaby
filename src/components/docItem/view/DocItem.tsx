import styles from './DocItem.module.scss';
import type { DocumentType } from '../types/types';
import { Typography } from '@/shared/ui';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';

export interface DocumentsItemProps {
  documentsItem: DocumentType;
}

export const DocItem = ({ documentsItem }: DocumentsItemProps) => {
  const { file_ru } = documentsItem;
  const { tField } = useLocalized();
  const title = tField(documentsItem, 'title');
  const open_in_new_tab = true;

  const handleClick = () => {
    if (!file_ru) return;

    if (open_in_new_tab) {
      window.open(file_ru, '_blank', 'noopener,noreferrer');
    } else {
      const link = document.createElement('a');
      link.href = file_ru;
      link.download = file_ru.split('/').pop() || 'document.pdf'; // имя файла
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
        className={styles['documents-item__title']}>
        {title}
      </Typography>
      <IconDownloadCircle onClick={handleClick} className={styles['documents-item__icon']} />
    </div>
  );
};
