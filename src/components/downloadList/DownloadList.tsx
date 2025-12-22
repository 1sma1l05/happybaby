import styles from './DownloadList.module.scss';
import { Typography } from '@/shared/ui';
import { IconDownloadCircle } from '@/shared/assets/icons/Icons';
import { DownloadItem } from '@/shared/types/downloadItem.types';

interface DownloadListProps {
  downloadList: DownloadItem[];
}

export const DownloadList = ({ downloadList }: DownloadListProps) => {
  return (
    <div className={styles['download-list']}>
      {downloadList.map((item) => (
        <div key={item.id} className={styles['download-list__item']}>
          <Typography color='gray-950' variant='h5' weight='bold' className={styles['download-list__item-title']}>
            {item.title}
          </Typography>
          <IconDownloadCircle className={styles['download-list__item-icon']} />
        </div>
      ))}
    </div>
  );
};
