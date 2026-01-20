import styles from './PublicationsEvents.module.scss';
import { Button } from '@/shared/ui';
import { NewsCard } from '../../../components';
import { useMemo, useState } from 'react';
import { usePublicationsNewsType } from '../../model';

export const PublicationsEvents = () => {
  const { publicationsNewsType } = usePublicationsNewsType('event');
  console.log(publicationsNewsType, 'events')
  const itemsPerPage = 9;
  const totalPages = Math.ceil(publicationsNewsType.length / itemsPerPage);
  const [page, setPage] = useState(1);
  const paginatedData = useMemo(() => {
    return publicationsNewsType.slice(0, page * itemsPerPage);
  }, [page]);

  return (
    <div className={styles['news-main']}>
      <div className={styles['news-main__items']}>
        {paginatedData.map((item) => (
          <NewsCard newsCard={item} />
        ))}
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
