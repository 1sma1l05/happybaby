import styles from './Faq.module.scss';
import { useFaq } from '../../model';
import { FaqItem } from './FaqItem';

export const FaqItems = () => {
  const { faqItems, isDesktop } = useFaq();

  if (faqItems.length > 2 && isDesktop) {
    return (
      <div className={styles['faq__columns']}>
        <div className={styles['faq__column']}>
          <div className={styles['faq__items']}>
            {
              faqItems.slice(0, Math.ceil(faqItems.length / 2)).map(item => (
                <FaqItem key={item.id} faqItem={item} />
              ))
            }
          </div>
        </div>
        <div className={styles['faq__column']}>
          <div className={styles['faq__items']}>
            {
              faqItems.slice(Math.ceil(faqItems.length / 2)).map(item => (
                <FaqItem key={item.id} faqItem={item} />
              ))
            }
          </div>
        </div>
      </div>
    )
  } else {
    return (
      <div className={styles['faq__items']}>
        {
          faqItems.map(item => (
            <FaqItem key={item.id} faqItem={item} />
          ))
        }
      </div>
    )
  }
};
