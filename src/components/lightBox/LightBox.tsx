import { Typography } from '@/shared/ui';
import styles from './LightBox.module.scss';
import { useEffect, useRef } from 'react';
import { IconCircleArrowBig } from '@/shared/assets';
import classNames from 'classnames';

interface LightBoxProps {
    preview?: string;
    fileType: 'image' | 'video' | null;
    file: string | null;
    id?: number;
    title?: string | null;
    caption?: string | null;
    formatted_date?: string | null;
    isOpenLightBox: boolean;
    closeLightBox: () => void;
    prevArrow: () => void;
    nextArrow: () => void;
}

export const LightBox = ({
    preview,
    fileType,
    file,
    id,
    title,
    caption,
    formatted_date,
    closeLightBox,
    isOpenLightBox,
    prevArrow,
    nextArrow
}: LightBoxProps) => {
    const touchStartX = useRef<number | null>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;

        const diff = touchStartX.current - e.changedTouches[0].clientX;
        const SWIPE_THRESHOLD = 50;

        if (diff > SWIPE_THRESHOLD) nextArrow();
        else if (diff < -SWIPE_THRESHOLD) prevArrow();

        touchStartX.current = null;
    };

    useEffect(() => {
        document.body.style.overflow = isOpenLightBox ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpenLightBox]);

    return (
        <div className={styles['light-box-background']} onClick={closeLightBox}>
            <div
                className={styles['light-box']}
                onClick={e => e.stopPropagation()}
            >
                <IconCircleArrowBig
                    direction='left'
                    className={styles['light-box__icon']}
                    onClick={prevArrow}
                />

                <div
                    className={styles['light-box__media']}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    {fileType === 'image' || !fileType ? (
                        <img src={file || undefined} alt={title || 'media'} />
                    ) : (
                        <video key={id} src={file || undefined} controls poster={preview} />
                    )}

                    {(fileType === 'image' || !fileType) && (
                        <div className={styles['light-box__media-texts']}>
                            {formatted_date && (
                                <Typography
                                    color='white-100'
                                    variant='bodyText'
                                    weight='regular'
                                >
                                    {formatted_date}
                                </Typography>
                            )}
                            {title && (
                                <Typography
                                    color='white-100'
                                    variant='h5'
                                    weight='regular'
                                >
                                    {title}
                                </Typography>
                            )}
                            {caption && (
                                <Typography
                                    color='white-100'
                                    variant='bodyText'
                                    weight='regular'
                                >
                                    {caption}
                                </Typography>
                            )}
                        </div>
                    )}
                </div>

                <IconCircleArrowBig
                    direction='right'
                    className={classNames(
                        styles['light-box__icon'],
                        styles['light-box__icon--right']
                    )}
                    onClick={nextArrow}
                />
            </div>
        </div>
    );
};
