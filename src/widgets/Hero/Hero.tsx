import styles from './Hero.module.scss';
import { dataT } from './types';
import { Container, Typography } from '@/shared/ui';

const data: dataT = [
  {
    number: '2002',
    text: 'fifash founded',
  },
  {
    number: '2002',
    text: 'fifash founded',
  },
  {
    number: '2002+',
    text: 'fifash founded',
  },
];

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <Container className={styles.hero__container}>
        <div className={styles.hero__content}>
          <Typography variant='h1' className={styles.hero__title}>
            Радость ребенка
          </Typography>
          <Typography variant='bodyText1' className={styles.hero__description}>
            Дарим радость, надежду и будущее
            <br /> детям с особенностями развития и их семьям
          </Typography>
        </div>
      </Container>

      <div className={styles.hero__items}>
        {data.map((item, idx) => (
          <>
            <div className={styles.hero__item} key={idx}>
              <Typography
                variant='h3'
                className={styles['hero__item-title']}
                color='brown'
                align='center'
              >
                {item.number}
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['hero__item-text']}
                color='brown'
                transform='capitalize'
                align='center'
              >
                {item.text}
              </Typography>
            </div>
            {idx === data.length - 1 ? null : (
              <div className={styles.hero__line} />
            )}
          </>
        ))}
      </div>
    </section>
  );
};
