import styles from './MissionAndGoals.module.scss';
import { Container } from '@/shared/ui';
import { MissionAndGoalsItems } from '../components';

export const MissionAndGoals = () => {
  return (
    <section className={styles['about-items']}>
      <Container>
        <MissionAndGoalsItems />
      </Container>
    </section>
  );
};
