import styles from './GalleryDetailsMain.module.scss';
import { Container } from '@/shared/ui';
import { AlbumDetailsList } from '../components';
import { GalleryDetailsType } from '../../../model';

interface GalleryDetailsMainProps {
    galleryDetails: GalleryDetailsType
}

export const GalleryDetailsMain = ({ galleryDetails }: GalleryDetailsMainProps) => {
    const { media_assets } = galleryDetails;
    return (
        <div className={styles['gallery-details-main']}>
            <Container>
                <AlbumDetailsList albumDetailsList={media_assets} />
            </Container>
        </div>
    );
};

