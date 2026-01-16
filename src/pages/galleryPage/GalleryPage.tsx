import styles from './GalleryPage.module.scss';
import { GalleryHero, GalleryMain } from "@/modules/gallery";

export const GalleryPage = () => {
  return (
    <div className={styles['gallery-page']}>
      <GalleryHero />
      <GalleryMain />
    </div>
  )
};
