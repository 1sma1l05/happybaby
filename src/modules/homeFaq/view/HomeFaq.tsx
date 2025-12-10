import styles from './HomeFaq.module.scss';
import { useState } from 'react';
import classNames from 'classnames';
import { Container, Typography } from '@/shared/ui';
import { IconCircleArrow } from '@/shared/assets';

const datas = [
  {
    id: 0,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 1,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 2,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 3,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 4,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 5,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 6,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
  {
    id: 7,
    text: ' Flimsy dragons wobble under neon skies, while toasted clocks sing jellyfish lullabies tonight.',
    description:
      'Banana chairs whisper secrets to invisible penguins dancing in the fog; plastic oceans hum forgotten songs of bubblegum thunder. Purple sandwiches ride bicycles made of stardust and rubber chickens.',
  },
];

export const HomeFaq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  console.log(openIndex);

  return (
    <section className={styles.faq}>
      <Container className={styles.faq__container}>
        <Typography variant='h2' weight='bold' className={styles.faq__title}>
          Часто задаваемые вопросы
        </Typography>
        <ul className={styles.faq__items}>
          {datas.map((item) => (
            <li key={item.id} className={styles.faq__item}>
              <div className={styles.title} onClick={() => setOpenIndex(openIndex === item.id ? null : item.id)}>
                <Typography variant='bodyText2' weight='semibold' className={styles['faq__item-text']}>
                  {item.text}
                </Typography>
                <IconCircleArrow direction='down' />
              </div>
              <div className={classNames(styles.description, openIndex === item.id ? styles.open : '')}>
                <Typography variant='bodyText2' weight='regular'>
                  {item.description}
                </Typography>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
