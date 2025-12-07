import styles from './Header.module.scss';
import { FC } from 'react';
import header_first from 'shared/assets/images/header_first.png';
import header_second from 'shared/assets/images/header_second.png';
import { Link } from 'react-router-dom';
import { Button, Container, Typography } from '@/shared/ui';
import { paths } from '@/shared/constants/consts';

export const Header: FC = () => {
  return (
    <header className={styles.wrapper}>
      <Container className={styles.container}>
        <Link to={paths.home} className={styles.logo}>
          <img src={header_first} alt='logo1' className={styles.logoOne} />
          <img src={header_second} alt='logo2' className={styles.logoTwo} />
        </Link>

        <div className={styles.navBlock}>
          <nav className={styles.nav}>
            <Link to={paths.aboutUs}>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                О фонде
              </Typography>
            </Link>
            <Link to={paths.projects}>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                Проекты
              </Typography>
            </Link>
            <Link to={paths.news}>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                Новости
              </Typography>
            </Link>
            <Link to={paths.reports}>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                Отчеты
              </Typography>
            </Link>

            <Link to={paths.galleries}>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                Галерея
              </Typography>
            </Link>
          </nav>

          {/* замените этот селект на какой-нибудь ui кит */}
          <select className={styles.langSelect}>
            <option>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                Ru
              </Typography>
            </option>
            <option>
              <Typography variant='bodyText1' weight='bold' color='secondary'>
                En
              </Typography>
            </option>
          </select>
          <Button variant='primary' className={styles.btn}>
            Пожертвовать
          </Button>
        </div>
      </Container>
    </header>
  );
};
