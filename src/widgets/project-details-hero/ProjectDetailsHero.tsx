import { Container, Typography } from '@/shared/ui';
import styles from './ProjectDetailsPage.module.scss';

export const ProjectDetailsHero = () => {
    return (
        <section className={styles['project-details-hero']}>
            <Container>
                <Typography variant='h5' weight='semibold'>Проекты</Typography>
            </Container>
        </section>
    );
};

