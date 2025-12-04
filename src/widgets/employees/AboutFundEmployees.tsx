import styles from './AboutFundEmployees.module.scss';
import { Container, Typography } from '@/shared/ui';
import { SliderSecondary } from '../slider-secondary/view/SliderSecondary';
import { SliderCardTertiary } from '@/entities/SliderCardTertiary/view/SliderCardTertiary';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';

export const Employees = () => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    const isTablet = useMediaQuery(breakpoints.tablet);
    const arrFakeData = [
        {
            id: 0,
            title: 'John Smith',
            text: 'CEO'
        },
        {
            id: 1,
            title: 'Arsa Ismail',
            text: 'Programmer'
        },
        {
            id: 2,
            title: 'John Smith',
            text: 'CEO'
        },
        {
            id: 2,
            title: 'John Smith',
            text: 'CEO'
        },
        {
            id: 2,
            title: 'John Smith',
            text: 'CEO'
        },
    ]

    return (
        <section className={styles['employees']}>
            <Container className={styles['employees__container']}>
                <Typography variant={useResponsiveVariant('h2', 'h2', 'h2')} weight='bold' className={styles['employees__title']}>
                    Сотрудники
                </Typography>
                <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px' className={styles['employees__slider']}>
                    {
                        arrFakeData.map((item, index) => <SliderCardTertiary {...item} />)
                    }
                </SliderSecondary>
            </Container>
        </section>
    );
};

