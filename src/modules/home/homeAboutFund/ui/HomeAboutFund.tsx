import styles from './HomeAboutFund.module.scss';
import { AboutFundItems } from '../components';
import { Button, Container } from '@/shared/ui';
import { paths } from '@/shared/consts';

export const HomeAboutFund = () => {
  return (
    <section className={styles['about-fund']}>
      <Container className={styles['about-fund__container']}>
        <AboutFundItems />
        <Button type='details' to={paths.about} className={styles['about-fund__button']} />
      </Container>
    </section>
  );
};
