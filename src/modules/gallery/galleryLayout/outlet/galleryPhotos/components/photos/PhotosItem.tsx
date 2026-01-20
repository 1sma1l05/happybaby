import styles from './Photos.module.scss';
import { useState } from 'react';
import { LightBox } from '@/components';
import { PhotoType } from '../../model';
import { Typography } from '@/shared/ui';
import { getFileType } from '@/shared/lib';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

interface PhotosItemProps {
    photosList: PhotoType[]
    photosItem: PhotoType
    index: number
}

export const PhotosItem = ({ photosList, photosItem, index }: PhotosItemProps) => {
    const [isOpenLightBox, setIsOpenLightBox] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const fileType = getFileType(photosList[currentIndex].file);
    const { tField } = useLocalized();
    const title = tField(photosList[currentIndex], 'title');
    const caption = tField(photosList[currentIndex], 'caption');
    const file = photosList[currentIndex].file || photosList[currentIndex].external_url;
    const formatted_date = photosList[currentIndex].formatted_date;

    const openLightBox = (index: number) => {
        setIsOpenLightBox(true)
        setCurrentIndex(index);
    }

    const closeLightBox = () => {
        setIsOpenLightBox(false)
    }

    const prevArrow = () => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : photosList.length - 1));
    const nextArrow = () => setCurrentIndex((prev) => (prev < photosList.length - 1 ? prev + 1 : 0));

    return (
        <>
            <div className={styles['photos__item']} onClick={() => openLightBox(index)}>
                <img src={photosItem.file || photosItem.external_url || undefined} alt={title || 'image'} className={styles['photos__item-image']} />
                <div className={styles['photos__item-texts']}>
                    {tField(photosItem, 'title') && (
                        <Typography
                            color='white-100'
                            variant='h5'
                            weight='regular'
                        >
                            {tField(photosItem, 'title')}
                        </Typography>
                    )}
                    {tField(photosItem, 'caption') && (
                        <Typography
                            color='white-100'
                            variant='bodyText'
                            weight='regular'
                        >
                            {tField(photosItem, 'caption')}
                        </Typography>
                    )}
                </div>
            </div>
            {
                isOpenLightBox && (
                    <LightBox
                        title={title}
                        caption={caption}
                        file={file}
                        formatted_date={formatted_date}
                        fileType={fileType}
                        isOpenLightBox={isOpenLightBox}
                        closeLightBox={closeLightBox}
                        prevArrow={prevArrow}
                        nextArrow={nextArrow}
                    />
                )
            }
        </>
    );
};
