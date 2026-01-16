import styles from './GalleryDetailsHero.module.scss';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import { GalleryDetailsType } from '../../model';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

interface GalleryDetailsHeroProps {
    galleryDetails: GalleryDetailsType
}

export const GalleryDetailsHero = ({ galleryDetails }: GalleryDetailsHeroProps) => {
    const { cover, year } = galleryDetails;
    const { tField } = useLocalized();
    const title = tField(galleryDetails, 'title');
    const description = tField(galleryDetails, 'description');

    return (
        <HeroWrapper heroType='primary' heroPage='gallery-details' background={cover}>
            <div className={styles['gallery-details-hero__content']}>
                <Typography color='white-100' variant='h4' weight='medium'>
                    {year}
                </Typography>
                <Typography color='white-100' variant='h1' weight='bold'>
                    {title}
                </Typography>
                <Typography color='white-100' variant='h5' weight='regular' className={styles['gallery-details-hero__description']}>
                    {description}
                </Typography>
            </div>
        </HeroWrapper>
    );
};

