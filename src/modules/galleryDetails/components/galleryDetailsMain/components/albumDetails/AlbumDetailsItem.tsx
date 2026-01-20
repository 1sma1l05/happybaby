import styles from './AlbumDetails.module.scss';
import { Typography } from '@/shared/ui';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { GalleryDetailsItemType } from '@/modules/galleryDetails/model';
import { useState } from 'react';
import { LightBox } from '@/components';
import { getFileType } from '@/shared/lib';

interface AlbumDetailsItemProps {
    items: GalleryDetailsItemType[]
    item: GalleryDetailsItemType
    index: number
}

export const AlbumDetailsItem = ({ items, item, index }: AlbumDetailsItemProps) => {
    const { file, preview } = item;
    const [isOpenLightBox, setIsOpenLightBox] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const { tField } = useLocalized();
    const title = tField(items[currentIndex], 'title');
    const fileType = getFileType(file);

    const openLightBox = (index: number) => {
        setIsOpenLightBox(true)
        setCurrentIndex(index);
    }

    const closeLightBox = () => {
        setIsOpenLightBox(false)
    }

    const prevArrow = () => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
    const nextArrow = () => setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));

    return (
        <>
            <div className={styles['album-details__item']} style={{ backgroundImage: `url(${item.file})` }} onClick={() => openLightBox(index)}>
                <Typography color='white-100' variant='h5' weight='regular'>{title}</Typography>
            </div>
            {
                isOpenLightBox && (
                    <LightBox
                        preview={preview}
                        fileType={fileType}
                        file={items[currentIndex].file}
                        title={title}
                        formatted_date={items[currentIndex].formatted_date}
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
