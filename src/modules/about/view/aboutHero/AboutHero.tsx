import styles from './AboutHero.module.scss';
import { Container, Typography } from '@/shared/ui';

export const AboutHero = () => {
  return (
    <section className={styles['about-hero']}>
      <Container>
        <div className={styles['about-hero__content']}>
          <Typography color='white-100' variant='h1' weight='bold'>
            About US
          </Typography>
          <Typography color='white-100' variant='h5' weight='regular' className={styles['about-home__description']}>
            Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis
            nunc non magna mi. Suspendisse nisl vel lectus platea nisl Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. .
          </Typography>
        </div>
      </Container>
    </section>
  );
};
