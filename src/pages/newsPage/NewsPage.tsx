import styles from './NewsPage.module.scss';
import { NewsHero, NewsLayout } from '@/modules/news';

export const NewsPage = () => {
  return (
    <div className={styles['news-page']}>
      <NewsHero />
      <NewsLayout />
    </div>
  );
};
