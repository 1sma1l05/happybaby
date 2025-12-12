import { ProjectsHero } from '../view';
import styles from './ProjectsPage.module.scss';
import { ProjectsList } from '../../../shared/ui/projectsList/projectsList';

export const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: 'Our Projects1',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
    {
      id: 2,
      title: 'Our Projects2',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
    {
      id: 3,
      title: 'Our Projects3',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
    {
      id: 4,
      title: 'Our Projects4',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
    {
      id: 5,
      title: 'Our Projects5',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
    {
      id: 6,
      title: 'Our Projects6',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
    {
      id: 7,
      title: 'Our Projects7',
      description: 'How one Webflow user grew his single person consultancy from $0-100K in 14 months'
    },
  ]

  return <div className={styles['projects-page']}>
    <ProjectsHero />
    <ProjectsList projects={projects} />
  </div>;
};
