import { FundItems } from '../components';
import styles from './AboutFundItems.module.scss';
import { Container } from '@/shared/ui';

export const AboutFundItems = () => {
  return (
    <section className={styles['about-fund-items']}>
      <Container>
        <FundItems />
      </Container>
    </section>
  );
};
