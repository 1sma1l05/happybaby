import styles from './Faq.module.scss';
import { useFaq } from '../model';
import { FaqItems } from '../components';
import { Container, Typography } from '@/shared/ui';

export const Faq = () => {
  const { t, faqList } = useFaq();
  if (faqList.length > 0)
    return (
      <section className={styles['faq']}>
        <Container>
          <Typography
            color='brown'
            variant='h2'
            weight='bold'
            align='center'
            className={styles['faq__title']}>
            {t('main.faqTitle')}
          </Typography>
          <FaqItems />
        </Container>
      </section>
    );
};
