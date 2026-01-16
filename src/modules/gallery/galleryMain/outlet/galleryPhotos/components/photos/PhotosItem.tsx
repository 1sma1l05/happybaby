import styles from './Photos.module.scss';
import { Typography } from '@/shared/ui';
import { PhotoType, useGalleryPhotos } from '../../model';

interface PhotosItemProps {
    photosItem: PhotoType
}

export const PhotosItem = ({ photosItem }: PhotosItemProps) => {
    const { file, external_url } = photosItem;
    const { tField } = useGalleryPhotos();
    const title = tField(photosItem, 'title');
    const caption = tField(photosItem, 'caption');

    const handleOnClick = () => {
        if (external_url) {
            window.open(external_url, '_blank')
        }
    }

    return (
        <div className={styles['photos__item']} style={{ backgroundImage: `url(${file})` }} onClick={handleOnClick}>
            <Typography color='white-100' variant='h5' weight='regular' className={styles['photos__item-title']}>{title}</Typography>
            <Typography color='white-100' variant='bodyText' weight='regular'>{caption}</Typography>
        </div>
    );
};

