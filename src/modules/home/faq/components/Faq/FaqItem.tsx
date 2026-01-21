import styles from './Faq.module.scss';
import { useFaq } from '../../model';
import { FaqItemType } from '../../model/types';
import classNames from 'classnames';
import { useState } from 'react';
import { Typography } from '@/shared/ui';
import { IconCircleArrow } from '@/shared/assets';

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
      <div className={styles['faq__item-question']}>
        <Typography
          color='brown'
          variant='bodyText'
          weight='semibold'
          className={styles['faq__item-question-text']}>
          {question}
        </Typography>
        <IconCircleArrow
          direction='down'
          className={classNames(
            styles['faq__item-question-icon'],
            isOpen && styles['faq__item-question-icon--isOpen'],
          )}
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>
      <Typography
        color='brown'
        variant='bodyText'
        weight='regular'
        className={classNames(styles['faq__item-answer'], styles[`faq__item-answer--${isOpen}`])}>
        {answer}
      </Typography>
    </li>
  );
};
