import styles from './Videos.module.scss';
import { VideosItem } from './VideosItem';
import { useGalleryVideos } from '../../model';
import { Button } from '@/shared/ui';
import emptyStateImages from '@/shared/assets/images/empty-state-images.jpg';

export const VideosList = () => {
  const { galleryVideos, visibleCount, showAll } = useGalleryVideos();

  return (
    <div className={styles['videos']}>
      {galleryVideos.length > 0 ? (
        <>
          <div className={styles['videos__list']}>
            {galleryVideos.slice(0, visibleCount).map((item, index) => (
              <VideosItem
                key={item.id}
                videosItem={item}
                videosList={galleryVideos}
                index={index}
              />
            ))}
          </div>
          {galleryVideos.length > visibleCount && (
            <Button type='showMore' onClick={showAll} className={styles['videos__button']} />
          )}
        </>
      ) : (
        <div className={styles['videos__empty-state-image']}>
          <img src={emptyStateImages} alt='image' />
        </div>
      )}
    </div>
  );
};
