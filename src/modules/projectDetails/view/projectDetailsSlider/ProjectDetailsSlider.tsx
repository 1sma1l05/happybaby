import styles from './ProjectDetailsSlider.module.scss';
import { SliderCardTertiary } from '@/entities';
import { SliderSecondary } from '../../../../shared/ui/sliderSecondary';
import { Container } from '@/shared/ui';

export const ProjectDetailsSlider = () => {
    return (
        <section className={styles['project-details-slider']}>
            <Container>
                <SliderSecondary>
                    {
                        Array.from({ length: 6 }, (_, i) => (
                            <SliderCardTertiary key={i} id={i} />
                        ))
                    }
                </SliderSecondary>
            </Container>
        </section>
    );
};