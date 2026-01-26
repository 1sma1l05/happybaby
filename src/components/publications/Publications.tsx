import styles from './Publications.module.scss';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/shared/ui';
import { NewsList } from '@/components';
import { NewsItemType } from '@/modules/news/newsLayout/model';
import emptyStateNews from '@/shared/assets/images/empty-state-news.jpg';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { getPublicationsNewsType } from '@/modules/news/newsLayout/outlet/api';

type NewsType = 'news' | 'story' | 'event';

interface PublicationsProps {
  news_type: NewsType;
  limit?: number;
}

type PublicationsResponse = {
  results: NewsItemType[];
  count: number;
};

export const Publications = ({ news_type, limit }: PublicationsProps) => {
  const [page, setPage] = useState(1);
  const [news, setNews] = useState<NewsItemType[]>([]);
  const [firstLoaded, setFirstLoaded] = useState(false);

  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  const LIMIT = limit ? limit : isMobile ? 4 : isTablet ? 6 : 9;

  const { data, isFetching } = useQuery<PublicationsResponse, Error>({
    queryKey: ['publicationsNewsType', news_type, page],
    queryFn: () => getPublicationsNewsType(news_type, page, LIMIT),
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (!data) return;

    setNews((prev) => {
      const ids = new Set(prev.map((i) => i.id));
      const newItems = data.results.filter((i) => !ids.has(i.id));
      return [...prev, ...newItems];
    });

    if (!firstLoaded) setFirstLoaded(true);
  }, [data, firstLoaded]);

  const isInitialLoading = !firstLoaded && isFetching;
  const showEmptyState = firstLoaded && news.length === 0;

  return (
    <div className={styles['news-main']}>
      {isInitialLoading && <div className={styles['news-main__loader']}>Loading...</div>}

      {!isInitialLoading && !showEmptyState && news.length > 0 && (
        <>
          <div className={styles['news-main__items']}>
            <NewsList newsList={news} />
          </div>

          {news.length !== data?.count && (
            <Button
              type='showMore'
              className={styles['news-main__button']}
              onClick={() => setPage((prev) => prev + 1)}
              disabled={isFetching}
              isLoading={isFetching}
            />
          )}
        </>
      )}

      {showEmptyState && (
        <div className={styles['news-main__empty-state-image']}>
          <img src={emptyStateNews} alt='Нет новостей' />
        </div>
      )}
    </div>
  );
};
