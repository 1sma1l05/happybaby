import styles from './KeyPrograms.module.scss';
import { useKeyPrograms } from '../model';
import { KeyProgramsList } from '../components';
import { Container, Typography } from '@/shared/ui';

export const KeyPrograms = () => {
  const { t, keyProgramsList } = useKeyPrograms();

  if (keyProgramsList.length > 0)
    return (
      <section className={styles['key-programs']}>
        <Container>
          <Typography
            color='brown'
            variant='h2'
            weight='bold'
            align='center'
            className={styles['key-programs__title']}>
            {t('main.keyProgramsTitle')}
          </Typography>
          <KeyProgramsList />
        </Container>
      </section>
    );
};
