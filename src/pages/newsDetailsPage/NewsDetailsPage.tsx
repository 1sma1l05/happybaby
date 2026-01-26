import styles from './NewsDetailsPage.module.scss';
import { useParams } from 'react-router-dom';
import { NewsDetailsHero, NewsDetailsInfo, NewsDetailsRelated } from '@/modules/newsDetails';
import { usePublicationDetails } from '@/modules/newsDetails/model';

export const NewsDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { publicationDetails } = usePublicationDetails(slug ?? '');
  if (publicationDetails) {
    return (
      <div className={styles['news-details-page']}>
        <NewsDetailsHero newsDetails={publicationDetails} />
        <NewsDetailsInfo newsDetails={publicationDetails} />
        <NewsDetailsRelated />
      </div>
    );
  }
};
