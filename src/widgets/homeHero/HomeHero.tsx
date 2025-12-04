import styles from './HomeHero.module.scss';
import classNames from 'classnames';
import { Container, Typography } from '@/shared/ui';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';

export const HomeHero = () => {
  return (
    <section className={styles.hero}>
      <Container className={styles.hero__container}>
        <div className={styles.hero__content}>
          <Typography variant={useResponsiveVariant('h1', 'h1', 'h1')} weight='bold' className={styles.hero__title}>
            Радость ребенка
          </Typography>
          <Typography variant={useResponsiveVariant('bodyText1', 'bodyText2', 'section')} weight='regular' className={styles.hero__description}>
            Дарим радость, надежду и будущее
            <br /> детям с особенностями развития и их семьям
          </Typography>
        </div>
      </Container>
      <div className={styles.hero__items}>
        <div className={styles.hero__item}>
          <Typography variant={useResponsiveVariant('bodyText3', 'bodyText3', 'bodyText3')} weight='bold' className={styles['hero__item-title']}>
            2002
          </Typography>
          <Typography variant='bodyText4' weight='regular' className={styles['hero__item-text']}>
            fifash founded
          </Typography>
        </div>
        <div className={styles.hero__line} />
        <div className={styles.hero__item}>
          <Typography variant={useResponsiveVariant('bodyText3', 'bodyText3', 'bodyText3')} weight='bold' className={styles['hero__item-title']}>
            2002
          </Typography>
          <Typography variant='bodyText4' weight='regular' className={styles['hero__item-text']}>
            fifash founded
          </Typography>
        </div>
        <div className={classNames(styles.hero__line, styles['hero__line--second'])} />
        <div className={classNames(styles.hero__item, styles['hero__item--third'])}>
          <Typography variant={useResponsiveVariant('bodyText3', 'bodyText3', 'bodyText3')} weight='bold' className={styles['hero__item-title']}>
            2002 +
          </Typography>
          <Typography variant='bodyText4' weight='regular' className={styles['hero__item-text']}>
            fifash founded
          </Typography>
        </div>
      </div>
    </section>
  );
};
