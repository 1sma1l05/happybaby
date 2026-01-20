import styles from './Videos.module.scss';
import { useState } from 'react';
import { LightBox } from '@/components';
import playButton from '@/shared/assets/images/play-buttton.png';
import { VideoType } from '../../model';
import { Typography } from '@/shared/ui';
import { getFileType } from '@/shared/lib';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

interface VideosItemProps {
    videosItem: VideoType;
    videosList: VideoType[];
    index: number;
}

export const VideosItem = ({ videosItem, videosList, index }: VideosItemProps) => {
    const { tField } = useLocalized();

    const [isOpenLightBox, setIsOpenLightBox] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightBox = (index: number) => {
        setCurrentIndex(index);
        setIsOpenLightBox(true);
    };

    const closeLightBox = () => setIsOpenLightBox(false);

    const prevArrow = () =>
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : videosList.length - 1));

    const nextArrow = () =>
        setCurrentIndex((prev) => (prev < videosList.length - 1 ? prev + 1 : 0));

    const title = tField(videosItem, 'title');
    const caption = tField(videosItem, 'caption');
    const fileType = getFileType(videosItem.file);
    const preview = videosList[currentIndex].preview;
    const file = videosList[currentIndex].file || videosList[currentIndex].external_url;

    return (
        <>
            <div
                className={styles['videos__item']}
                style={{ backgroundImage: `url(${videosItem.preview})` }}
                onClick={() => openLightBox(index)}
            >
                {title && (
                    <Typography color='white-100' variant='h5' weight='regular' className={styles['videos__item-title']}>
                        {title}
                    </Typography>
                )}
                {caption && (
                    <Typography color='white-100' variant='bodyText' weight='regular'>
                        {caption}
                    </Typography>
                )}
                <img src={playButton} alt="image" className={styles['videos__item-button']} />
            </div>
            {isOpenLightBox && (
                <LightBox
                    id={currentIndex}
                    fileType={fileType}
                    preview={preview}
                    file={file}
                    isOpenLightBox={isOpenLightBox}
                    closeLightBox={closeLightBox}
                    prevArrow={prevArrow}
                    nextArrow={nextArrow}
                />
            )}
        </>
    );
};
