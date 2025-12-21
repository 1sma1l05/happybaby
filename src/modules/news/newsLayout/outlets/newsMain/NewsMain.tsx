import styles from './NewsMain.module.scss';
import { fakeDataNews } from '../../model/fakeDatas';
import { NewsCard } from '../../components';
import { Button } from '@/shared/ui';

export const NewsMain = () => {
  return (
    <div className={styles['news-main']}>
      <div className={styles['news-main__items']}>
        {fakeDataNews.map((item) => (
          <NewsCard newsCard={item} />
        ))}
      </div>
      <Button type='showMore' className={styles['news-main__button']} />
    </div>
  );
};
