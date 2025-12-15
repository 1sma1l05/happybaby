import styles from './NewsPage.module.scss';
import { NewsHero, NewsLayout } from '../view';

export const NewsPage = () => {
  return (
    <div className={styles['news-page']}>
      <NewsHero />
      <NewsLayout />
    </div>
  );
};
