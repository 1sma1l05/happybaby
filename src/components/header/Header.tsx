import styles from './Header.module.scss';
import { MobileMenuModal } from '../mobileMenuModal/MobileMenuModal';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconArrow, MainLogo } from '@/shared/assets';
import { Button, Container } from '@/shared/ui';
import { headerNav } from '@/shared/consts/consts';

interface HeaderProps {
  toggleModal?: () => void;
}

export const Header = ({ toggleModal }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };
  const navigateToHome = () => {
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <Container className={styles.header__container}>
        <MainLogo className={styles.header__mainLogo} onClick={navigateToHome} />
        <div className={styles.header__rightBlock}>
          <nav className={styles.header__nav}>
            {headerNav.map((item) => (
              <Button type='nav' to={item.to} key={item.id}>
                {item.title}
              </Button>
            ))}
          </nav>
          <div className={styles.header__selectWrapper}>
            <select className={styles.header__select}>
              <option value='ru'>Ru</option>
              <option value='en'>En</option>
            </select>
            <IconArrow direction='down' className={styles.header__arrow} />
          </div>
          <Button type='details' onClick={toggleModal} className={styles.header__button}>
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
