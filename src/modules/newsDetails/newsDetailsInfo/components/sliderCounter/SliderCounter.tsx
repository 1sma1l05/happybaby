import styles from './SliderCounter.module.scss';
import { Typography } from '@/shared/ui';

export const SliderCounter = () => {
    return (
        <Typography color='gray-950' variant='h4' weight='medium' style={{ opacity: '70%' }} className={styles['slider-counter']}>
            1 из 10
        </Typography>
    );
};

