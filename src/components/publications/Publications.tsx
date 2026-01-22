import styles from './Publications.module.scss';
import { Button } from '@/shared/ui';
import { NewsList } from '@/components';
import { useEffect, useState } from 'react';
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { getPublicationsNewsType } from '@/modules/news/newsLayout/outlet/api';
import { NewsItemType } from '@/modules/news/newsLayout/model';

type NewsType = 'news' | 'story' | 'event';

interface PublicationsProps {
    news_type: NewsType
    limit?: number
}

export const Publications = ({ news_type, limit }: PublicationsProps) => {
    const [page, setPage] = useState(1);
    const [news, setNews] = useState<NewsItemType[]>([]);

    const isMobile = useMediaQuery(breakpoints.mobile);
    const isTablet = useMediaQuery(breakpoints.tablet);
    const LIMIT = limit ? limit : isMobile ? 4 : isTablet ? 6 : 9;

    const { data, isFetching } = page === 1
        ? useSuspenseQuery({
            queryKey: ['publicationsNewsType', news_type],
            queryFn: () => getPublicationsNewsType(news_type, page, LIMIT)
        }) : (
            useQuery({
                queryKey: ['publicationsNewsType', news_type, page],
                queryFn: () => getPublicationsNewsType(news_type, page, LIMIT)
            })
        )

    useEffect(() => {
        if (!data) return;
        setNews(prev => {
            const ids = new Set(prev.map(i => i.id));
            const newItems = data.results.filter(i => !ids.has(i.id));
            return [...prev, ...newItems];
        });
    }, [data]);

    return (
        <div className={styles['news-main']}>
            <div className={styles['news-main__items']}>
                <NewsList newsList={news} />
            </div>

            {news.length !== data?.count && (
                <Button
                    type="showMore"
                    className={styles['news-main__button']}
                    isLoading={isFetching}
                    onClick={() => setPage(prev => prev + 1)}
                    disabled={isFetching}
                />
            )}
        </div>
    );
};