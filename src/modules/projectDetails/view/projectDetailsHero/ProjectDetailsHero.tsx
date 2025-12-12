import styles from './ProjectDetailsHero.module.scss';
import { Container, Typography } from '@/shared/ui';

export const ProjectDetailsHero = () => {
    return (
        <section className={styles['project-details-hero']}>
            <Container>
                <div className={styles['project-details-hero__content']}>
                    <Typography variant='h4' weight='semibold' className={styles['project-details-hero__subtitle']}>Проекты</Typography>
                    <Typography variant='h1' weight='bold' className={styles['project-details-hero__title']}>Помочь детям</Typography>
                    <Typography variant='h5' weight='regular' className={styles['project-details-hero__text']}>
                        Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt. Tincidunt volutpat nec sociis odio commodo risus nisl arcu faucibus. Vestibulum id duis nunc non magna mi. Suspendisse nisl vel lectus platea nisl .
                        Lorem ipsum dolor sit amet consectetur. Faucibus venenatis ut sit tincidunt.
                    </Typography>
                </div>
            </Container>
        </section>
    );
};

