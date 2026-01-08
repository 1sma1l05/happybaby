import styles from './AboutFund.module.scss';
import { AboutFundItems } from '../components';
import { paths } from '@/shared/consts';
import { Button, Container } from '@/shared/ui';

export const AboutFund = () => {
  return (
    <section className={styles['about-fund']}>
      <Container className={styles['about-fund__container']}>
        <AboutFundItems />
        <Button type='details' to={paths.about} className={styles['about-fund__button']} />
      </Container>
    </section>
  );
};
