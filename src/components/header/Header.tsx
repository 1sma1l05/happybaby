import styles from './Header.module.scss';
import { LanguageSelect } from '../languageSelect/LanguageSelect';
import { MobileMenuModal } from '../mobileMenuModal/MobileMenuModal';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MainLogo } from '@/shared/assets';
import { headerNav } from '@/shared/consts/consts';
import { Button, Container } from '@/shared/ui';

interface HeaderProps {
  isMenuOpen: boolean;
  isModalOpen: boolean;
  toggleMenu: () => void;
  toggleModal: () => void;
}

export const Header = ({ isMenuOpen, toggleMenu, toggleModal }: HeaderProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const navigateToHome = () => {
    navigate('/');
  };
  return (
    <>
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
            <div className={styles.header__burgerMenu} onClick={toggleMenu}>
              <input
                type='checkbox'
                id='burger-toggle'
                className={styles.burgerToggle}
                checked={isMenuOpen}
                onChange={toggleMenu}
              />
              <label htmlFor='burger-toggle' className={styles.burgerButton}>
                <span></span>
                <span></span>
                <span></span>
              </label>
            </div>
          </div>
        </Container>
      </header>
      <MobileMenuModal isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} toggleModal={toggleModal} />
    </>
  );
};
