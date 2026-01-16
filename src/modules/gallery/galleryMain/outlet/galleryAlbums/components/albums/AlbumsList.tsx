import styles from './Albums.module.scss';
import { Button } from '@/shared/ui';
import { AlbumsItem } from './AlbumsItem';
import { useGalleryAlbums } from '../../model';

export const AlbumsList = () => {
    const { galleryAlbums, visibleCount, showAll } = useGalleryAlbums();
    return (
        <div className={styles['albums']}>
            <div className={styles['albums__list']}>
                {
                    galleryAlbums.slice(0, visibleCount).map(item => <AlbumsItem key={item.id} albumsItem={item} />)
                }
            </div>
            {galleryAlbums.length > visibleCount && <Button type='showMore' onClick={showAll} className={styles['albums__button']} />}
        </div>
    );
};

