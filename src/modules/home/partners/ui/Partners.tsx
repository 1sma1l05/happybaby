import styles from './Partners.module.scss';
import { usePartners } from '../model';
import { PartnersList } from '../components';
import { Container, Typography } from '@/shared/ui';

export const Partners = () => {
  const { t, partners } = usePartners();

  if (partners.length > 0)
    return (
      <section className={styles['partners']}>
        <Container>
          <Typography
            color='brown'
            variant='h2'
            weight='bold'
            align='center'
            className={styles['partners__title']}>
            {t('main.partnersTitle')}
          </Typography>
          <PartnersList />
        </Container>
      </section>
    );
};
