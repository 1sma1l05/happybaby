import styles from './HomeFaq.module.scss';
import { Container, Typography } from '@/shared/ui';
import { useFaq } from '../model';
import { FaqItems } from '../components';

export const HomeFaq = () => {
  const { t } = useFaq();
  
  return (
    <section className={styles.faq}>
      <Container className={styles.faq__container}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['faq__title']}>
          {t('main.faqTitle')}
        </Typography>
        <FaqItems />
      </Container>
    </section>
  );
};
