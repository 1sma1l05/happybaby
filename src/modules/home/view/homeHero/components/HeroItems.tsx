import styles from './HeroItems.module.scss';
import { Typography } from '@/shared/ui';
import classNames from 'classnames';

type Data = {
    number: string;
    text: string;
};

const data: Data[] = [
    {
        number: '2002',
        text: 'fifash founded',
    },
    {
        number: '2002',
        text: 'fifash founded',
    },
    {
        number: '2002+',
        text: 'fifash founded',
    },
];

export const HeroItems = () => {
    return (
        <div className={styles.hero__items}>
            {data.map((item, idx) => (
                <>
                    <div className={classNames(styles.hero__item, idx === data.length - 1 && styles['hero__item--third'])} key={idx}>
                        <Typography color='brown' variant='text1' weight='bold' align='center' className={styles['hero__item-title']}>
                            {item.number}
                        </Typography>
                        <Typography color='brown' variant='text2' weight='regular' align='center' transform='capitalize' className={styles['hero__item-text']}>
                            {item.text}
                        </Typography>
                    </div>
                    {idx === data.length - 1 ? null : <div className={classNames(styles.hero__line, idx === data.length - 2 && styles['hero__line--second'])} />}
                </>
            ))}
        </div>
    );
};
