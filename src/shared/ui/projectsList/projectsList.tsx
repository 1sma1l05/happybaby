import styles from './projectsList.module.scss';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { Project } from '@/shared/types/project';
import { Button, CardPrimary, Container } from '@/shared/ui';
import { useState } from 'react';

interface ProjectsListProps {
    projects: Project[];
}

export const ProjectsList = ({ projects }: ProjectsListProps) => {
    const [visibleCount, setVisibleCount] = useState(4);
    const isMobile = useMediaQuery(breakpoints.mobile);

    const showMore = () => {
        setVisibleCount(projects.length)
    }

    return (
        <section className={styles['projects-list']}>
            <Container>
                <div className={styles['projects-list__items']}>
                    {
                        projects.slice(0, isMobile ? visibleCount : projects.length).map((item, index) => <CardPrimary key={index} {...item} />)
                    }
                </div>
                <Button type='showMore' className={styles['projects-page__button']} onClick={showMore} disabled={visibleCount === projects.length} />
            </Container>
        </section>
    );
};
