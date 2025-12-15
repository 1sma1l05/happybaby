import styles from './NewsLayout.module.scss';
import { Outlet, useNavigate } from 'react-router-dom';
import { Container } from '@/shared/ui';
import { paths } from '@/shared/consts/consts';

export const NewsLayout = () => {
  const navigate = useNavigate();

  return (
    <section className={styles['news-layout']}>
      <Container>
        <ul className={styles['news-layout__nav-items']}>
          <div onClick={() => navigate(paths.news)} className={styles['news-layout__nav-item']}>
            Новости
          </div>
          <div onClick={() => navigate(paths.newsFamilyHistory)} className={styles['news-layout__nav-item']}>
            История семей
          </div>
          <div onClick={() => navigate(paths.newsEvents)} className={styles['news-layout__nav-item']}>
            События
          </div>
        </ul>
        <Outlet />
      </Container>
    </section>
  );
};
