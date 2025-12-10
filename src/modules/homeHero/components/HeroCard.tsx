import styles from './HeroCard.module.scss';
import { FC } from 'react';
import { Typography } from '@/shared/ui';

type DataT = {
  number: string;
  text: string;
}[];

const data: DataT = [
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

export const HeroCard: FC = () => {
  return (
    <div className={styles.hero__items}>
      {data.map((item, idx) => (
        <>
          <div className={styles.hero__item} key={idx}>
            <Typography variant='h3' className={styles['hero__item-title']} color='brown' align='center' weight='bold' font={'Frank'}>
              {item.number}
            </Typography>
            <Typography variant='bodyText2' className={styles['hero__item-text']} color='brown' transform='capitalize' align='center' font={'Lato'} weight='regular'>
              {item.text}
            </Typography>
          </div>
          {idx === data.length - 1 ? null : <div className={styles.hero__line} />}
        </>
      ))}
    </div>
  );
};
