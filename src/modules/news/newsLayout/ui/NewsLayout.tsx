import styles from './NewsLayout.module.scss';
import { Outlet, useNavigate } from 'react-router-dom';
import { Button, Container } from '@/shared/ui';
import { paths } from '@/shared/consts/consts';

export const NewsLayout = () => {
  const navigate = useNavigate();

  const navigateTo = (url: string) => {
    navigate(url);
  };

  return (
    <section className={styles['news-layout']}>
      <Container>
        <ul className={styles['news-layout__nav-items']}>
          <Button type='navItem' onClick={() => navigateTo(paths.news)}>
            Новости
          </Button>
          <Button type='navItem' onClick={() => navigateTo(paths.newsFamilyHistory)}>
            История семей
          </Button>
          <Button type='navItem' onClick={() => navigateTo(paths.newsEvents)}>
            События
          </Button>
        </ul>
        <div className={styles['news-layout__outlet']}>
          <Outlet />
        </div>
      </Container>
    </section>
  );
};
