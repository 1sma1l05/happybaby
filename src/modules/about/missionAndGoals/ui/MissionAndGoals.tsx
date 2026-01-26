import styles from './MissionAndGoals.module.scss';
import { MissionAndGoalsItems } from '../components';
import { Container } from '@/shared/ui';

export const MissionAndGoals = () => {
  return (
    <section className={styles['about-items']}>
      <Container>
        <MissionAndGoalsItems />
      </Container>
    </section>
  );
};
