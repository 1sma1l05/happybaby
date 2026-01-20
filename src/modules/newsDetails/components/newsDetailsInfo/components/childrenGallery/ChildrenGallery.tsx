import styles from './ChildrenGallery.module.scss';
import { Carusel } from '@/shared/ui';
import { MediaType } from '@/modules/newsDetails/model';

interface ChildrenGalleryProps {
  media: MediaType[];
  onSlideChange: (index: number) => void;
}

export const ChildrenGallery = ({ media, onSlideChange }: ChildrenGalleryProps) => {
  return (
    <Carusel slidesToShow={1} centerPadding='35px' centerMode={media.length > 1} afterChange={onSlideChange} className={styles['children-gallery']}>
      {
        media.map(item => (
          <div className={styles['children-gallery__image']}>
            <img src={item.url} alt='image' />
          </div>
        ))
      }
    </Carusel>
  );
};
