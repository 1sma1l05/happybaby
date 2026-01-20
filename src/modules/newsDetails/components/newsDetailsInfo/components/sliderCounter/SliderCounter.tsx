import styles from './SliderCounter.module.scss';
import { Typography } from '@/shared/ui';

interface SliderCounterProps {
    current: number;
    total: number;
}

export const SliderCounter = ({ current, total }: SliderCounterProps) => {
    return (
        <Typography color='gray-950' variant='h4' weight='medium' style={{ opacity: '70%' }} className={styles['slider-counter']}>
            <div>{current}</div> из <div>{total}</div>
        </Typography>
    );
};

