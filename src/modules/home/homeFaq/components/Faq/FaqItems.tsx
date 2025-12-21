import styles from './Faq.module.scss';
import { FaqItem } from './FaqItem';
import { useFaq } from '../../model';
import classNames from 'classnames';

export const FaqItems = () => {
  const { faqItems } = useFaq();
  return (
    <ul className={classNames(styles[`faq__items`], styles[`faq__items--2`])}>
      {faqItems.map((item) => (
        <FaqItem {...item} />
      ))}
    </ul>
  );
};
