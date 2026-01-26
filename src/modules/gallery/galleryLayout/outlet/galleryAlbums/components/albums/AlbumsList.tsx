import styles from './Albums.module.scss';
import { AlbumsItem } from './AlbumsItem';
import { useGalleryAlbums } from '../../model';
import { Button } from '@/shared/ui';
import emptyStateImages from '@/shared/assets/images/empty-state-images.jpg';

export const AlbumsList = () => {
  const { galleryAlbums, visibleCount, showAll } = useGalleryAlbums();
  return (
    <div className={styles['albums']}>
      {galleryAlbums.length > 0 ? (
        <>
          <div className={styles['albums__list']}>
            {galleryAlbums.slice(0, visibleCount).map((item) => (
              <AlbumsItem key={item.id} albumsItem={item} />
            ))}
          </div>
          {galleryAlbums.length > visibleCount && (
            <Button type='showMore' onClick={showAll} className={styles['albums__button']} />
          )}
        </>
      ) : (
        <div className={styles['albums__empty-state-image']}>
          <img src={emptyStateImages} alt='image' />
        </div>
      )}
    </div>
  );
};
