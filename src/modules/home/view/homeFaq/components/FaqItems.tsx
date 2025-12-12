import styles from './FaqItems.module.scss';
import classNames from "classnames";
import { useState } from 'react';
import { Typography } from '@/shared/ui';
import { IconCircleArrow } from '@/shared/assets';
import { FAQ } from '@/modules/home/model/types';

interface FaqItemsProps {
    faq: FAQ[];
}

export const FaqItems = ({ faq }: FaqItemsProps) => {
    return (
        <ul className={classNames(styles[`faq__items`], styles[`faq__items--2`])}>
            {faq.map(item => {
                const [isOpen, setIsOpen] = useState(false);
                return (
                    <li key={item.id} className={styles['faq__item']}>
                        <div className={styles['faq__question']}>
                            <Typography color='brown' variant='bodyText' weight='semibold' className={styles['faq__question-text']}>
                                {item.question}
                            </Typography>
                            <IconCircleArrow direction='down' className={classNames(styles['faq__question-icon'], isOpen && styles['faq__question-icon--isOpen'])} onClick={() => setIsOpen(!isOpen)} />
                        </div>
                        {
                            isOpen && (
                                <Typography color='brown' variant='bodyText' weight='regular' className={styles['faq__answer']}>
                                    {item.answer}
                                </Typography>
                            )
                        }
                    </li>
                )
            })}
        </ul>
    );
};

