import styles from './Hero.module.scss';
import classNames from 'classnames';
import { Container, Typography } from '@/shared/ui';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <Container className={styles.hero__container}>
        <div className={styles.hero__content}>
          <Typography
            variant='h1'
            weight='bold'
            lineHeight='lh140'
            className={styles.hero__title}
          >
            Радость ребенка
          </Typography>
          <Typography
            variant='bodyText1'
            weight='regular'
            lineHeight='lh160'
            className={styles.hero__description}
          >
            Дарим радость, надежду и будущее
            <br /> детям с особенностями развития и их семьям
          </Typography>
        </div>
      </Container>
      <div className={styles.hero__items}>
        <div className={styles.hero__item}>
          <Typography
            variant='bodyText3'
            weight='bold'
            lineHeight='lh120'
            className={styles['hero__item-title']}
          >
            2002
          </Typography>
          <Typography
            variant='bodyText4'
            weight='regular'
            lineHeight='lh120'
            className={styles['hero__item-text']}
          >
            fifash founded
          </Typography>
        </div>
        <div className={styles.hero__line} />
        <div className={styles.hero__item}>
          <Typography
            variant='bodyText3'
            weight='bold'
            lineHeight='lh120'
            className={styles['hero__item-title']}
          >
            2002
          </Typography>
          <Typography
            variant='bodyText4'
            weight='regular'
            lineHeight='lh120'
            className={styles['hero__item-text']}
          >
            fifash founded
          </Typography>
        </div>
        <div
          className={classNames(
            styles.hero__line,
            styles['hero__line--second'],
          )}
        />
        <div className={styles.hero__item}>
          <Typography
            variant='bodyText3'
            weight='bold'
            lineHeight='lh120'
            className={styles['hero__item-title']}
          >
            2002 +
          </Typography>
          <Typography
            variant='bodyText4'
            weight='regular'
            lineHeight='lh120'
            className={styles['hero__item-text']}
          >
            fifash founded
          </Typography>
        </div>
      </div>
    </section>
  );
};
