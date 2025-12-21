import styles from './HomeFaq.module.scss';
import { FaqItems } from '../components';
import { Container, Typography } from '@/shared/ui';

export const HomeFaq = () => {
  return (
    <section className={styles.faq}>
      <Container className={styles.faq__container}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['faq__title']}>
          Часто задаваемые вопросы
        </Typography>
        <FaqItems />
      </Container>
    </section>
  );
};
