import styles from './NewsLayout.module.scss';
import { NavLink, Outlet } from 'react-router-dom';
import { Button, Container } from '@/shared/ui';
import { paths } from '@/shared/consts/consts';

export const NewsLayout = () => {
  return (
    <section className={styles['news-layout']}>
      <Container>
        <ul className={styles['news-layout__nav-items']}>
          <NavLink
            to={paths.news.publications.publicationsNews}
            end
            className={({ isActive }) => (isActive ? styles.active : '')}>
            <Button type='navItem' className={styles['news-layout__button']}>Новости</Button>
          </NavLink>
          <NavLink
            to={paths.news.publications.publicationsStory}
            className={({ isActive }) => (isActive ? styles.active : '')}>
            <Button type='navItem' className={styles['news-layout__button']}>История семей</Button>
          </NavLink>
          <NavLink
            to={paths.news.publications.publicationsEvent}
            className={({ isActive }) => (isActive ? styles.active : '')}>
            <Button type='navItem' className={styles['news-layout__button']}>События</Button>
          </NavLink>
        </ul>
        <div className={styles['news-layout__outlet']}>
          <Outlet />
        </div>
      </Container>
    </section>
  );
};
