import styles from './AboutTeam.module.scss';
import { useTeam } from '../model';
import { TeamList } from '../components';
import { Container, Typography } from '@/shared/ui';

export const AboutTeam = () => {
  const { t, teamList } = useTeam();
  if (teamList.length > 0) {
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
  }
};
