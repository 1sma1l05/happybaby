import styles from './NewsCard.module.scss';
import { useNavigate } from 'react-router-dom';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { Button, Typography } from '@/shared/ui';
import { endpoints } from '@/shared/api/endpoints';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { NewsItemType } from '@/shared/types';

interface NewsCardProps {
  newsCard: NewsItemType;
}

export const NewsCard = ({ newsCard }: NewsCardProps) => {
  const { tField } = useLocalized();
  const title = tField(newsCard, 'title');
  const short_description = tField(newsCard, 'short_description');
  const { cover, formatted_date, slug } = newsCard;
  const navigate = useNavigate();
  const isMobile = useMediaQuery(breakpoints.mobile);

  const navigateToDetails = () => {
    navigate(endpoints.news.publicationDetails(slug));
  };

  return (
    <div className={styles['news-card']}>
      <div className={styles['news-card__image']}>
        <img src={cover} alt='image' />
      </div>
      <div className={styles['news-card__text']}>
        <Typography
          color='gray-950'
          variant='h4'
          weight='medium'
          className={styles['news-card__title']}>
          {title}
        </Typography>
        <Typography
          color='gray-950'
          variant='h5'
          weight='regular'
          className={styles['news-card__description']}>
          {short_description}
        </Typography>
      </div>
      <Typography
        color='gray-950'
        variant='bodyText'
        weight='medium'
        className={styles['news-card__date']}>
        {formatted_date}
      </Typography>
      <Button type='readMore' className={styles['news-card__button']} onClick={navigateToDetails}>
        {isMobile && 'Узнать подробнее'}
      </Button>
    </div>
  );
};
