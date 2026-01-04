import styles from './NewsMain.module.scss';
import { Button } from '@/shared/ui';
import { NewsList } from '@/components';
import { fakeDataNews } from '../../model/fakeDatas';

export const NewsMain = () => {
  return (
    <div className={styles['news-main']}>
      <div className={styles['news-main__items']}>
        <NewsList newsList={fakeDataNews} />
      </div>
      <Button type='showMore' className={styles['news-main__button']} />
    </div>
  );
};
