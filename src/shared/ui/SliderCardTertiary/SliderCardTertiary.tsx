import { FC } from 'react';
import styles from './SliderCardTertiary.module.scss';
import { Typography } from '@/shared/ui';
// import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';
// import { useResponsiveWeight } from '@/shared/lib/media/getResponsiveWeight';
import CardTertiaryImage from '../../../shared/assets/images/card-tertiary-image.jpg';

interface SliderCardTertiaryProps {
    id: number,
    title?: string,
    text?: string
}

export const SliderCardTertiary: FC<SliderCardTertiaryProps> = ({ id, title, text }) => {
    return (
        <div className={styles['card']}>
            <div className={styles['card__image']}>
                <img src={CardTertiaryImage} alt="img" />
            </div>
            {/* {
                title && <Typography
                    variant={useResponsiveVariant('h4', 'subtitle', 'h3')}
                    weight={useResponsiveWeight('medium', 'medium', 'bold')}
                    className={styles['card__title']}
                >
                    {title}
                </Typography>
            }
            {
                text && <Typography
                    variant={useResponsiveVariant('h5', 'textBlock', 'section')}
                    weight={useResponsiveWeight('regular', 'regular', 'bold')}
                    className={styles['card__text']}
                >
                    {text}
                </Typography>
            } */}
        </div>
    );
};

