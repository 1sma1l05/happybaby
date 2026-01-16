import { Typography } from '@/shared/ui';
import styles from './LightBox.module.scss';
import { useEffect, useRef } from 'react';
import { IconCircleArrowBig } from '@/shared/assets';
import classNames from 'classnames';
import { GalleryDetailsItemType } from '@/modules/galleryDetails/model';
import { breakpoints, useMediaQuery } from '@/shared/lib';

interface LightBoxProps {
    image: string
    title: string | null
    formatted_date: string
    isOpenLightBox: boolean
    closeLightBox: () => void;
    prevArrow: () => void;
    nextArrow: () => void;
}

export const LightBox = ({ image, title, formatted_date, closeLightBox, isOpenLightBox, prevArrow, nextArrow }: LightBoxProps) => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    const touchStartX = useRef<number | null>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;

        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX.current - touchEndX;

        const SWIPE_THRESHOLD = 50;

        if (diff > SWIPE_THRESHOLD) {
            nextArrow();
        } else if (diff < -SWIPE_THRESHOLD) {
            prevArrow();
        }

        touchStartX.current = null;
    };

    useEffect(() => {
        document.body.style.overflow = isOpenLightBox ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpenLightBox]);

    return isMobile ? (
        <div
            className={styles['light-box-background']}
            onClick={closeLightBox}
        >
            <div
                className={styles['light-box__image--mobile']}
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <img src={image} alt="image" />
            </div>
        </div>
    ) : (
        <div className={styles['light-box-background']} onClick={closeLightBox}>
            <div className={styles['light-box']} onClick={e => e.stopPropagation()}>
                <IconCircleArrowBig direction='left' className={styles['light-box__icon']} onClick={prevArrow} />
                <div className={styles['light-box__image']} style={{ backgroundImage: `url(${image})` }}>
                    <Typography color='white-100' variant='bodyText' weight='regular' className={styles['light-box__date']}>{formatted_date}</Typography>
                    <Typography color='white-100' variant='h5' weight='regular'>{title}</Typography>
                </div>
                <IconCircleArrowBig direction='right' className={classNames(styles['light-box__icon'], styles['light-box__icon--right'])} onClick={nextArrow} />
            </div>
        </div>
    )
};

