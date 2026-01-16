import { useState } from 'react';
import styles from './AlbumDetails.module.scss';
import { AlbumDetailsItem } from './AlbumDetailsItem';
import { GalleryDetailsItemType } from '@/modules/galleryDetails/model';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { Button, Typography } from '@/shared/ui';

interface AlbumDetailsListProps {
    albumDetailsList: GalleryDetailsItemType[]
}

export const AlbumDetailsList = ({ albumDetailsList }: AlbumDetailsListProps) => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    const initialVisibleCount = isMobile ? 4 : 6;
    const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

    const showAll = () => {
        setVisibleCount(albumDetailsList.length)
    }

    return (
        <div className={styles['album-details']}>
            <Typography color='brown' variant='h3' weight='bold' className={styles['album-details__title']}>Благотворительность</Typography>
            <div className={styles['album-details__list']}>
                {
                    albumDetailsList.slice(0, visibleCount).map((item, index) => <AlbumDetailsItem key={item.id} items={albumDetailsList} item={item} index={index} />)
                }
            </div>
            {albumDetailsList.length > visibleCount && <Button type='showMore' onClick={showAll} className={styles['album-details__button']} />}
        </div>
    );
};

