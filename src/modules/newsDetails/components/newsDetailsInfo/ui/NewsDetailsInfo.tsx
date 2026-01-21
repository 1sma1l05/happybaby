import styles from './NewsDetailsInfo.module.scss';
import { PublicationDetailsType } from '../../../model';
import { ArticleHeader, ChildrenGallery, MainInfo, SliderCounter } from '../components';
import { useState } from 'react';
import { Container } from '@/shared/ui';
import newsDetailsInfoImageFirst from '@/shared/assets/images/news-details-info-image-first.jpg';
import newsDetailsInfoImageSecond from '@/shared/assets/images/news-details-info-image-second.jpg';

const fallbackMedia = [
  {
    type: 'photo',
    url: newsDetailsInfoImageFirst,
  },
  {
    type: 'photo',
    url: newsDetailsInfoImageSecond,
  },
];

interface NewsDetailsInfoType {
  newsDetails: PublicationDetailsType;
}

export const NewsDetailsInfo = ({ newsDetails }: NewsDetailsInfoType) => {
  const { formatted_date, media } = newsDetails;
  const displayMedia = media.length > 0 ? media : fallbackMedia;
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className={styles['news-details-info']}>
      <Container className={styles['news-details-info__container']}>
        <div className={styles['news-details-info__block-top']}>
          <ArticleHeader formatted_date={formatted_date} />
          <MainInfo newsDetails={newsDetails} />
        </div>
        <div className={styles['news-details-info__block-middle']}>
          <SliderCounter current={currentSlide + 1} total={displayMedia.length} />

          <ChildrenGallery media={displayMedia} onSlideChange={setCurrentSlide} />
        </div>
      </Container>
    </section>
  );
};
