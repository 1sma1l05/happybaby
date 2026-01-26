import styles from './NewsList.module.scss';
import { NewsCard } from '../newsCard/NewsCard';
import { NewsItemType } from '@/shared/types';

interface NewsListProps {
  newsList: NewsItemType[];
}

export const NewsList = ({ newsList }: NewsListProps) => {
  return (
    <div className={styles['news-list']}>
      {newsList.map((item) => (
        <NewsCard newsCard={item} />
      ))}
    </div>
  );
};
