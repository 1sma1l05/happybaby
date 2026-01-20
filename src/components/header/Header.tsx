import styles from './Header.module.scss';
import { MobileMenuModal } from '../mobileMenuModal/MobileMenuModal';
import { LanguageSelect } from '../languageSelect/LanguageSelect';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { MainLogo } from '@/shared/assets';
import { Button, Container, DonateDetailsModal, Modal } from '@/shared/ui';
import { headerNav } from '@/shared/consts/consts';

export const Header = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const navigateToHome = () => {
    navigate('/');
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const [openModal, setOpenModal] = useState<boolean>(false);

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
            <Button
              type='donate'
              onClick={() => setOpenModal(true)}
              className={styles.header__button}
            />
            <div className={styles.header__burgerMenu}>
              <input
                type='checkbox'
                id='burger-toggle'
                className={styles.burgerToggle}
                checked={isMenuOpen}
                onChange={handleToggle}
              />
              <label htmlFor='burger-toggle' className={styles.burgerButton}>
                <span></span>
                <span></span>
                <span></span>
              </label>
            </div>
          </div>
          <MobileMenuModal
            isMenuOpen={isMenuOpen}
            handleToggle={handleToggle}
            toggleModal={() => setOpenModal(true)}
          />
        </Container>
      </header>
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <DonateDetailsModal toggleModal={() => setOpenModal(false)} />
        </Modal>
      )}
    </>
  );
};
