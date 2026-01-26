import { AlbumDetailsList } from '../components';
import { GalleryDetailsType } from '../../../model';
import { Container } from '@/shared/ui';

interface GalleryDetailsMainProps {
  galleryDetails: GalleryDetailsType;
}

export const GalleryDetailsMain = ({ galleryDetails }: GalleryDetailsMainProps) => {
  const { media_assets } = galleryDetails;
  return (
    <div>
      <Container>
        <AlbumDetailsList albumDetailsList={media_assets} />
      </Container>
    </div>
  );
};
