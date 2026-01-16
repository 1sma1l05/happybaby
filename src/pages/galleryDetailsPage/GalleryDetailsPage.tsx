import styles from './GalleryDetailsPage.module.scss';
import { Loader } from "@/components";
import { GalleryDetailsHero, GalleryDetailsMain } from "@/modules/galleryDetails/components";
import { useGalleryDetails } from "@/modules/galleryDetails/model";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export const GalleryDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return;
  const { galleryDetails } = useGalleryDetails(slug);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, []);

  return <div className={styles['gallery-details-page']}>
    <GalleryDetailsHero galleryDetails={galleryDetails} />
    <GalleryDetailsMain galleryDetails={galleryDetails} />
  </div>;
};
