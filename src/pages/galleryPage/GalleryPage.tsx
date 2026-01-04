import styles from './GalleryPage.module.scss';
import { GalleryHero } from "@/modules/gallery";

export const GalleryPage = () => {
  return (
    <div className={styles['gallery-page']}>
      <GalleryHero />
    </div>
  )
};
