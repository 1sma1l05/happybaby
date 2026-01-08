import styles from './GalleryHero.module.scss';
import { Typography } from '@/shared/ui';
import { HeroWrapper } from '@/components';
import { useGalleryHero } from '../model';

export const GalleryHero = () => {
    const { background, name, description } = useGalleryHero();
    return (
        <HeroWrapper heroType='primary' heroPage='about' background={background}>
            <div className={styles['gallery-hero__content']}>
                <Typography color='white-100' variant='h1' weight='bold'>
                    {name}
                </Typography>
                <Typography color='white-100' variant='h5' weight='regular' className={styles['gallery-hero__description']}>
                    {description}
                </Typography>
            </div>
        </HeroWrapper>
    );
};
