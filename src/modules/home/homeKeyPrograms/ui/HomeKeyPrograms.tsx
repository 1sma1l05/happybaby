import styles from './HomeKeyPrograms.module.scss';
import { KeyProgramsItems } from '../components';
import { Container, Typography } from '@/shared/ui';

export const HomeKeyPrograms = () => {
  return (
    <section className={styles['key-programs']}>
      <Container>
        <Typography color='brown' variant='h2' weight='bold' align='center' className={styles['key-programs__title']}>
          Ключевые программы
        </Typography>
        <KeyProgramsItems />
      </Container>
    </section>
  );
};
