import styles from './GalleryDetailsPage.module.scss';
import { useParams } from 'react-router-dom';
import { GalleryDetailsHero, GalleryDetailsMain } from '@/modules/galleryDetails/components';
import { useGalleryDetails } from '@/modules/galleryDetails/model';

export const GalleryDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const { galleryDetails } = useGalleryDetails(slug ?? '');

  if (galleryDetails) {
    return (
      <div className={styles['gallery-details-page']}>
        <GalleryDetailsHero galleryDetails={galleryDetails} />
        <GalleryDetailsMain galleryDetails={galleryDetails} />
      </div>
    );
  }
};
