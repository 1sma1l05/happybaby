import styles from './NewsDetailsRelated.module.scss';
import { usePublications } from '../model';
import { useParams } from 'react-router-dom';
import { NewsList } from '@/components';
import { Button, Container, Typography } from '@/shared/ui';

export const NewsDetailsRelated = () => {
  const { publications } = usePublications(1, 9);
  const { slug } = useParams<{ slug: string }>();

  const sortedPublications = publications.results.filter(
    (publication) => publication.slug !== slug,
  );

  return (
    <div className={styles['news-details-related']}>
      <Container>
        <div className={styles['news-details-related__title']}>
          <Typography color='brown' variant='h2' weight='semibold'>
            Вам может быть интересно
          </Typography>
          <Button type='readMore' className={styles['news-details-related__button']} />
        </div>
        <NewsList newsList={sortedPublications} />
      </Container>
    </div>
  );
};
