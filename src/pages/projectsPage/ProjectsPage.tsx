import styles from './ProjectsPage.module.scss';
import { useState } from 'react';
import { ProjectsHero } from '@/modules';
import { CardPrimary } from '@/entities';
import { Button, Container } from '@/shared/ui';
import { useMediaQuery } from '@/shared/lib';
import { breakpoints } from '@/shared/lib/media/breakpoints';
import { IconArrow } from '@/shared/assets';

export const ProjectsPage = () => {
  const [visibleCount, setVisibleCount] = useState(4);
  const isMobile = useMediaQuery(breakpoints.mobile);

  const showMore = () => {
    setVisibleCount(fakeData.length);
  };

  const fakeData = [
    {
      id: 1,
      title: 'Our Projects1',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
    {
      id: 2,
      title: 'Our Projects2',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
    {
      id: 3,
      title: 'Our Projects3',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
    {
      id: 4,
      title: 'Our Projects4',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
    {
      id: 5,
      title: 'Our Projects5',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
    {
      id: 6,
      title: 'Our Projects6',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
    {
      id: 7,
      title: 'Our Projects7',
      text: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months',
    },
  ];

  return (
    <div className={styles['projects-page']}>
      <ProjectsHero />
      <Container>
        <div className={styles['projects-page__cards']}>
          {fakeData.slice(0, isMobile ? visibleCount : fakeData.length).map((item, index) => (
            <CardPrimary key={index} {...item} />
          ))}
        </div>
        <Button variant='primary' icon={<IconArrow direction='down' />} className={styles['projects-page__button']} onClick={showMore} disabled={visibleCount === fakeData.length}>
          Показать больше
        </Button>
      </Container>
    </div>
  );
};
