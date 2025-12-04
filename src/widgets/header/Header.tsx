import styles from './Header.module.scss';
import { FC, useState } from 'react';
import { Button, Container, Typography } from '@/shared/ui';
import { IconArrow, MainLogo } from '@/shared/assets';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';
import { MobileMenuModal } from '../mobile-menu-modal/MobileMenuModal';
import classNames from 'classnames';

interface HeaderProps {
  toggleModal?: () => void;
}

export const Header: FC<HeaderProps> = ({ toggleModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMenuOpen(prev => !prev);
  };

  return (
    <header className={styles.header}>
      <Container className={styles.header__container}>
        <MainLogo className={styles.header__mainLogo} />
        <div className={styles.header__rightBlock}>
          <nav className={styles.header__nav}>
            <Button type='nav' to='/about'>
              О фонде
            </Button>
            <Button type='nav' to='/projects'>
              Проекты
            </Button>
            <Button type='nav' to='/'>
              Новости
            </Button>
            <Button type='nav' to='/'>
              Отчёты
            </Button>
            <Button type='nav' to='/'>
              Галерея
            </Button>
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
            <input type="checkbox" id='burger-toggle' className={styles.burgerToggle} checked={isMenuOpen} onChange={handleToggle} />
            <label htmlFor="burger-toggle" className={styles.burgerButton}>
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
