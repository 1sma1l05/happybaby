import styles from './AboutOurStory.module.scss';
import { OurStoryItems } from '../components';
import { Container } from '@/shared/ui';

export const AboutOurStory = () => {
  return (
    <section className={styles['our-story']}>
      <Container>
        <OurStoryItems />
      </Container>
    </section>
  );
};
