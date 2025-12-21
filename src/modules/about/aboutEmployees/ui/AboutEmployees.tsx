import styles from './AboutEmployees.module.scss';
import { EmployeesItems } from '../components';
import { Container, Typography } from '@/shared/ui';

export const AboutEmployees = () => {
  return (
    <section className={styles['employees']}>
      <Container className={styles['employees__container']}>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['employees__title']}>
          Сотрудники
        </Typography>
        <EmployeesItems />
      </Container>
    </section>
  );
};
