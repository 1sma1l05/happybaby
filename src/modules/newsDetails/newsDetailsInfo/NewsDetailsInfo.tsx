import styles from './NewsDetailsInfo.module.scss';
import { Container } from '@/shared/ui';
import { ArticleHeader, ChildrenGallery, LastInfo, MainInfo, SliderCounter } from './components';

export const NewsDetailsInfo = () => {
  return (
    <section className={styles['news-details-info']}>
      <Container className={styles['news-details-info__container']}>
        <div className={styles['news-details-info__block-top']}>
          <ArticleHeader />
          <MainInfo />
        </div>
        <div className={styles['news-details-info__block-middle']}>
          <SliderCounter />
          <ChildrenGallery />
        </div>
        <div className={styles['news-details-info__block-bottom']}>
          <LastInfo />
        </div>
      </Container>
    </section>
  );
};
