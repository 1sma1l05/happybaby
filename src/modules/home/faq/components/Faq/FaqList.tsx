import styles from './Faq.module.scss';
import { useFaq } from '../../model';
import { FaqItem } from './FaqItem';

export const FaqItems = () => {
  const { faqList, isDesktop } = useFaq();
  if (faqList.length > 2 && isDesktop) {
    return (
      <div className={styles['faq__columns']}>
        <div className={styles['faq__column']}>
          <div className={styles['faq__items']}>
            {faqList.slice(0, Math.ceil(faqList.length / 2)).map((item) => (
              <FaqItem key={item.id} faqItem={item} />
            ))}
          </div>
        </div>
        <div className={styles['faq__column']}>
          <div className={styles['faq__items']}>
            {faqList.slice(Math.ceil(faqList.length / 2)).map((item) => (
              <FaqItem key={item.id} faqItem={item} />
            ))}
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className={styles['faq__items']}>
        {faqList.map((item) => (
          <FaqItem key={item.id} faqItem={item} />
        ))}
      </div>
    );
  }
};
