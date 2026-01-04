import styles from './Header.module.scss';
import { MobileMenuModal } from '../mobileMenuModal/MobileMenuModal';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconArrow, MainLogo } from '@/shared/assets';
import { Button, Container } from '@/shared/ui';
import { headerNav } from '@/shared/consts/consts';
import { LanguageSelect } from '../languageSelect/LanguageSelect';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  isMenuOpen: boolean;
  handleToggle: () => void;
  toggleModal?: () => void;
}

export const Header = ({ isMenuOpen, handleToggle, toggleModal }: HeaderProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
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
                {t(`${item.title}`)}
              </Button>
            ))}
          </nav>
          <LanguageSelect />
          <Button type='donate' onClick={toggleModal} className={styles.header__button} />
          <div className={styles.header__burgerMenu}>
            <input type='checkbox' id='burger-toggle' className={styles.burgerToggle} checked={isMenuOpen} onChange={handleToggle} />
            <label htmlFor='burger-toggle' className={styles.burgerButton}>
              <span></span>
              <span></span>
              <span></span>
            </label>
          </div>
        </div>
        <MobileMenuModal isMenuOpen={isMenuOpen} handleToggle={handleToggle} toggleModal={toggleModal} />
      </Container>
    </header>
  );
};
