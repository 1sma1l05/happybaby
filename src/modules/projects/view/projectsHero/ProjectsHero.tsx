import { Container, Typography } from '@/shared/ui';
import styles from './ProjectsHero.module.scss';

export const ProjectsHero = () => {
    return (
        <section className={styles['projects-hero']}>
            <Container className={styles['projects-hero__container']}>
                <div className={styles['projects-hero__content']}>
                    <Typography variant='h1' weight='bold' className={styles['projects-hero__title']}>Lorem ipsum dolor sit amet consectetur.</Typography>
                    <Typography variant='bodyText2' weight='regular' className={styles['projects-hero__text']}>
                        Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis nunc non magna mi. Suspendisse nisl vel lectus platea nisl
                        Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. .
                    </Typography>
                </div>
                <div className={styles['projects-hero__block']}>
                    <div className={styles['projects-hero__block-image']}>
                        <img src='https://cameralabs.org/media/k2/items/cache/4be89b2817d259a077820bd130b4fa62_L.jpg' alt="image" />
                    </div>
                    <Typography variant='bodyText1' weight='regular' className={styles['projects-hero__block-text']}>
                        Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis nunc non magna mi. Suspendisse nisl vel lectus platea nisl Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. .
                    </Typography>
                </div>
            </Container>
        </section>
    );
};
