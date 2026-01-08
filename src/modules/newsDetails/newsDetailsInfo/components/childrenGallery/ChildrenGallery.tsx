import styles from './ChildrenGallery.module.scss';
import newsDetailsInfoImageFirst from '@/shared/assets/images/news-details-info-image-first.jpg';
import { Carusel } from '@/shared/ui';

export const ChildrenGallery = () => {
  return (
    <Carusel slidesToShow={1} centerPadding='35px' className={styles['children-gallery']}>
      <img src={newsDetailsInfoImageFirst} alt='image' />
      <img src={newsDetailsInfoImageFirst} alt='image' />
      <img src={newsDetailsInfoImageFirst} alt='image' />
    </Carusel>
  );
};
