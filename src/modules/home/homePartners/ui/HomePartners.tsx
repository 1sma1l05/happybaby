import styles from './HomePartners.module.scss';
import { PartnersItems } from '../components';
import { Container, Typography } from '@/shared/ui';
import { usePartners } from '../model';

export const HomePartners = () => {
  const { t } = usePartners();
  return (
    <section className={styles['partners']}>
      <Container className={styles['partners__container']}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['partners__title']}>
          {t('main.partnersTitle')}
        </Typography>
        <PartnersItems />
      </Container>
    </section>
  );
};

