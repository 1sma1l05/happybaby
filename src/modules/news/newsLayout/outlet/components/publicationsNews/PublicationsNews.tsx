import styles from './PublicationsNews.module.scss';
import { usePublicationsNewsType } from '../../model';
import { useState } from 'react';
import { Button } from '@/shared/ui';
import { NewsList } from '@/components';

export const PublicationsNews = () => {
  const { publicationsNewsType } = usePublicationsNewsType('news');
  const itemsPerPage = 9;
  const totalPages = Math.ceil(publicationsNewsType.length / itemsPerPage);
  const [page, setPage] = useState(1);
  return (
    <div className={styles['news-main']}>
      <div className={styles['news-main__items']}>
        <NewsList newsList={publicationsNewsType} />
      </div>
      {page < totalPages && (
        <Button
          type='showMore'
          className={styles['news-main__button']}
          onClick={() => setPage(page + 1)}
        />
      )}
    </div>
  );
};
