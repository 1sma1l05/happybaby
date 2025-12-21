import styles from './Faq.module.scss';
import { FaqItemType } from '../../model';
import classNames from 'classnames';
import { useState } from 'react';
import { Typography } from '@/shared/ui';
import { IconCircleArrow } from '@/shared/assets';

export const FaqItem = ({ answer, question }: FaqItemType) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <li className={styles['faq__item']}>
      <div className={styles['faq__question']}>
        <Typography color='brown' variant='bodyText' weight='semibold' className={styles['faq__question-text']}>
          {question}
        </Typography>
        <IconCircleArrow direction='down' className={classNames(styles['faq__question-icon'], isOpen && styles['faq__question-icon--isOpen'])} onClick={() => setIsOpen(!isOpen)} />
      </div>
      <Typography color='brown' variant='bodyText' weight='regular' className={classNames(styles['faq__answer'], styles[`faq__answer--${isOpen}`])}>
        {answer}
      </Typography>
    </li>
  );
};
