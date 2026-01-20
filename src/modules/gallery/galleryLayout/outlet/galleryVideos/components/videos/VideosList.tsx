import styles from './Videos.module.scss';
import { Button } from '@/shared/ui';
import { VideosItem } from './VideosItem';
import { useGalleryVideos } from '../../model';

export const VideosList = () => {
    const { galleryVideos, visibleCount, showAll } = useGalleryVideos();

    return (
        <div className={styles['videos']}>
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
                <Button
                    type='showMore'
                    onClick={showAll}
                    className={styles['videos__button']}
                />
            )}
        </div>
    );
};
