import styles from './HomeFaq.module.scss';
import { Container, Typography } from '@/shared/ui';
import { FAQ } from '../../model/types';
import { FaqItems } from './components/FaqItems';

interface HomeFaqProps {
  faq: FAQ[];
}

export const HomeFaq = ({ faq }: HomeFaqProps) => {
  return (
    <section className={styles.faq}>
      <Container className={styles.faq__container}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['faq__title']}>
          Часто задаваемые вопросы
        </Typography>
        <FaqItems faq={faq} />
      </Container>
    </section>
  );
};
