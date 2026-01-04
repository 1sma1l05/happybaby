import styles from './ChildrenGallery.module.scss';
import { SliderSecondary } from '@/components';
import newsDetailsInfoImageFirst from '@/shared/assets/images/news-details-info-image-first.jpg';

export const ChildrenGallery = () => {
    return (
        <SliderSecondary slidesToShow={1} centerPadding='35px' className={styles['children-gallery']}>
            <img src={newsDetailsInfoImageFirst} alt='image' />
            <img src={newsDetailsInfoImageFirst} alt='image' />
            <img src={newsDetailsInfoImageFirst} alt='image' />
        </SliderSecondary>
    );
};

