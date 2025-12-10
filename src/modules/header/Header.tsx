import styles from './Header.module.scss';
import { MobileMenuModal } from '../mobile-menu-modal/MobileMenuModal';
import { FC, useState } from 'react';
import header_first from 'shared/assets/images/header_first.png';
import header_second from 'shared/assets/images/header_second.png';
import { Link } from 'react-router-dom';
import { Button, Container, Typography } from '@/shared/ui';
import { headerNav, paths } from '@/shared/constants/consts';

interface HeaderProps {
  toggleModal?: () => void;
}

export const Header: FC<HeaderProps> = ({ toggleModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };
  return (
    <header className={styles.wrapper}>
      <Container className={styles.container}>
        <Link to={paths.home} className={styles.logo}>
          <img src={header_first} alt='logo1' className={styles.logoOne} />
          <img src={header_second} alt='logo2' className={styles.logoTwo} />
        </Link>

        <div className={styles.navBlock}>
          <nav className={styles.nav}>
            {headerNav.map((item) => (
              <Button to={item.to} key={item.title} variant='nav'>
                {item.title}
              </Button>
            ))}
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
          <Button variant='primary' className={styles.btn} onClick={toggleModal}>
            Пожертвовать
          </Button>
          <div className={styles.header__burgerMenu}>
            <input type='checkbox' id='burger-toggle' className={styles.burgerToggle} checked={isMenuOpen} onChange={handleToggle} />
            <label htmlFor='burger-toggle' className={styles.burgerButton}>
              <span></span>
              <span></span>
              <span></span>
            </label>
          </div>
        </div>

        <MobileMenuModal isMenuOpen={isMenuOpen} handleToggle={handleToggle} />
      </Container>
    </header>
  );
};
