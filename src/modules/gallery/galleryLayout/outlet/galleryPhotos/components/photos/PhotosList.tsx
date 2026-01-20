import styles from './Photos.module.scss';
import { Button } from '@/shared/ui';
import { PhotosItem } from './PhotosItem';
import {  useGalleryPhotos } from '../../model';

export const PhotosList = () => {
    const { galleryPhotos, visibleCount, showAll } = useGalleryPhotos();

    return (
        <div className={styles['photos']}>
            <div className={styles['photos__list']}>
                {
                    galleryPhotos.slice(0, visibleCount).map((item, index) => <PhotosItem key={item.id} photosList={galleryPhotos} photosItem={item} index={index} />)
                }
            </div>
            {galleryPhotos.length > visibleCount && <Button type='showMore' onClick={showAll} className={styles['photos__button']} />}
        </div>
    );
};

