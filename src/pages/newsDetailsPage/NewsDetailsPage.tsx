import styles from './NewsDetailsPage.module.scss';
import { NewsDetailsHero, NewsDetailsInfo } from '@/modules/newsDetails';

export const NewsDetailsPage = () => {
  return (
    <div className={styles['news-details-page']}>
      <NewsDetailsHero />
      <NewsDetailsInfo />
    </div>
  );
};
