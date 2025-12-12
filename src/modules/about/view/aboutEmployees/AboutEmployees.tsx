import styles from './AboutEmployees.module.scss';
import { Container, Typography } from '@/shared/ui';
import { SliderSecondary } from '../../../../shared/ui/sliderSecondary/SliderSecondary';
import { SliderCardTertiary } from '@/shared/ui/SliderCardTertiary/SliderCardTertiary';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
// import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';

export const AboutEmployees = () => {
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
                {/* <Typography variant={useResponsiveVariant('h2', 'h2', 'h2')} weight='bold' className={styles['employees__title']}>
                    Сотрудники
                </Typography> */}
                <SliderSecondary>
                    {
                        arrFakeData.map((item, index) => <SliderCardTertiary {...item} />)
                    }
                </SliderSecondary>
            </Container>
        </section>
    );
};

