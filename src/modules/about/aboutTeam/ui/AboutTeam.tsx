import styles from './AboutTeam.module.scss';
import { TeamList } from '../components';
import { useTranslation } from 'react-i18next';
import { Container, Typography } from '@/shared/ui';

export const AboutTeam = () => {
  const { t } = useTranslation();
  return (
    <section className={styles['about-team']}>
      <Container className={styles['about-team__container']}>
        <Typography
          color='brown'
          variant='h2'
          weight='bold'
          align='center'
          className={styles['about-team__title']}>
          {t('about.team')}
        </Typography>
        <TeamList />
      </Container>
    </section>
  );
};
