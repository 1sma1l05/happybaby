import styles from './NewsDetailsRelated.module.scss';
import { usePublications } from '../model';
import { NewsList } from '@/components';
import { Button, Container, Typography } from '@/shared/ui';

export const NewsDetailsRelated = () => {
  const { publications } = usePublications();
  if (publications) {
    return (
      <div className={styles['news-details-related']}>
        <Container>
          <div className={styles['news-details-related__title']}>
            <Typography color='brown' variant='h2' weight='semibold'>
              Вам может быть интересно
            </Typography>
            <Button type='readMore' className={styles['news-details-related__button']} />
          </div>
          <NewsList newsList={publications} />
        </Container>
      </div>
    );
  }
};
