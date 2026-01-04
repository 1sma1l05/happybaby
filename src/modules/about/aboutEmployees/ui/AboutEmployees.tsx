import styles from './AboutEmployees.module.scss';
import { EmployeesItems } from '../components';
import { Container, Typography } from '@/shared/ui';
import { useEmployees } from '../model';

export const AboutEmployees = () => {
  const { t } = useEmployees();
  return (
    <section className={styles['employees']}>
      <Container className={styles['employees__container']}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['employees__title']}>
          {t('about.employees')}
        </Typography>
        <EmployeesItems />
      </Container>
    </section>
  );
};
