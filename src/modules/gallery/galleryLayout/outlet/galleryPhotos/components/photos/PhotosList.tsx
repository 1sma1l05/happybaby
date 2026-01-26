import styles from './Photos.module.scss';
import { PhotosItem } from './PhotosItem';
import { useGalleryPhotos } from '../../model';
import { Button } from '@/shared/ui';
import emptyStateImages from '@/shared/assets/images/empty-state-images.jpg';

export const PhotosList = () => {
  const { galleryPhotos, visibleCount, showAll } = useGalleryPhotos();

  return (
    <div className={styles['photos']}>
      {galleryPhotos.length > 0 ? (
        <>
          <div className={styles['photos__list']}>
            {galleryPhotos.slice(0, visibleCount).map((item, index) => (
              <PhotosItem
                key={item.id}
                photosList={galleryPhotos}
                photosItem={item}
                index={index}
              />
            ))}
          </div>
          {galleryPhotos.length > visibleCount && (
            <Button type='showMore' onClick={showAll} className={styles['photos__button']} />
          )}
        </>
      ) : (
        <div className={styles['photos__empty-state-image']}>
          <img src={emptyStateImages} alt='image' />
        </div>
      )}
    </div>
  );
};
