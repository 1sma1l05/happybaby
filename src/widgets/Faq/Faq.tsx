import styles from './Faq.module.scss';
import classNames from 'classnames';
import { FC, useState } from 'react';
// import { ArrowCircleIcon } from 'shared/assets/icons/Icons';
import { Typography } from '@/shared/ui';

export const Faq: FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className={styles.documentsSection}>
      <div className={styles.container}>
        <Typography variant='h2' color='brown' className={styles.title}>
          Учредительные документы фонда
        </Typography>

        <ul className={styles.list}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <li key={i} className={styles.item}>
              <div className={styles.textWrapper}>
                <Typography
                  variant='bodyText1'
                  color='gray-950'
                  className={styles.text}
                >
                  Flimsy dragons wobble under neon skies, while toasted clocks
                  sing jellyfish lullabies tonight.
                </Typography>
                <button
                  className={styles.btn}
                  onClick={() => setOpenIndex(i === openIndex ? null : i)}
                >
                  {/* <ArrowCircleIcon /> */}
                </button>
              </div>
              <div
                className={classNames(
                  styles.hidden,
                  i === openIndex && styles.open,
                )}
              >
                <Typography
                  variant='bodyText1'
                  color='gray-950'
                  className={styles.text}
                >
                  Flimsy dragons wobble under neon skies, while toasted clocks
                  sing jellyfish lullabies tonight.
                </Typography>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
