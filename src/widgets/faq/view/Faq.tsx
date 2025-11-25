import styles from './Faq.module.scss';
import { FC } from 'react';
import { Container, Typography } from '@/shared/ui';
import { IconCircleArrow } from '@/shared/assets';

const datas = [
  {
    id: 0,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 1,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 2,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 3,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 4,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 5,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 6,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
  {
    id: 7,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
  },
];

export const Faq: FC = () => {
  return (
    <section className={styles.faq}>
      <Container className={styles.faq__container}>
        <Typography variant='h2' weight='bold' className={styles.faq__title}>
          Часто задаваемые вопросы
        </Typography>
        <ul className={styles.faq__items}>
          {datas.map((item) => (
            <li key={item.id} className={styles.faq__item}>
              <Typography
                variant='bodyText2'
                weight='semibold'
                className={styles['faq__item-text']}
              >
                {item.text}
              </Typography>
              <IconCircleArrow direction='down' />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
