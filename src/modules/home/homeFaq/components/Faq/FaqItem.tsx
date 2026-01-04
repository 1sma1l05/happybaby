import styles from './Faq.module.scss';
import classNames from 'classnames';
import { useState } from 'react';
import { Typography } from '@/shared/ui';
import { IconCircleArrow } from '@/shared/assets';
import { FaqItemType } from '../../model/types';
import { useFaq } from '../../model';

interface FaqItemProps {
  faqItem: FaqItemType;
}

export const FaqItem = ({ faqItem }: FaqItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { tField } = useFaq();
  const question = tField(faqItem, 'question');
  const answer = tField(faqItem, 'answer');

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
