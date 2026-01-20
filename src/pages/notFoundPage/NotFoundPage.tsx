import styles from './NotFoundPage.module.scss';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Typography } from '@/shared/ui';
import notFoundHeroBackground from '@/shared/assets/images/not-found-hero-background.jpg';
import { useTranslation } from 'react-i18next';

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className={styles['not-found']} style={{ backgroundImage: `url(${notFoundHeroBackground})` }}>
      <Container className={styles['not-found__container']}>
        <div className={styles['not-found__content']}>
          <Typography color='white-100' variant='h2' weight='bold' className={styles['not-found__status-code']}>
            404
          </Typography>
          <Typography color='white-100' variant='h3' weight='bold' className={styles['not-found__title']}>
            {t('notFound.title')}
          </Typography>
          <Typography color='white-100' variant='h4' weight='medium' className={styles['not-found__text']}>
            {t('notFound.description')}
          </Typography>
          <Button type='goHome' onClick={() => navigate('/')} className={styles['not-found__button']} />
        </div>
      </Container>
    </div>
  );
};
