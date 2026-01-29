import styles from './MobileMenuModal.module.scss';
import { FC, useEffect } from 'react';
import classNames from 'classnames';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { IconCancelCircle, MainLogo } from '@/shared/assets';
import { Button, Container } from '@/shared/ui';
import { headerNav } from '@/shared/consts/consts';

interface MobileMenuModalProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  toggleModal: () => void;
  className?: string;
}

export const MobileMenuModal: FC<MobileMenuModalProps> = ({
  toggleMenu,
  toggleModal,
  className,
  isMenuOpen,
}) => {
  const { t } = useTranslation();
  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    console.log(isMenuOpen);
  }, []);

  return createPortal(
    <div
      className={classNames(
        styles['menuModal__wrapper'],
        !isMenuOpen && styles['menuModal__wrapper--close'],
      )}
      onClick={toggleMenu}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={classNames(
          className,
          styles.menuModal,
          isMenuOpen ? styles['menuModal--open'] : styles['menuModal--close'],
        )}>
        <div className={styles.menuModal__header}>
          <Container className={styles.menuModal__headerContainer}>
            <MainLogo className={styles.menuModal__mainLogo} onClick={toggleMenu} to='/' />
            <IconCancelCircle className={styles.menuModal__iconCancel} onClick={toggleMenu} />
          </Container>
        </div>
        <div className={styles.menuModal__content}>
          <Container
            classNameWrapper={styles.menuModal__contentContainerWrapper}
            className={styles.menuModal__contentContainer}>
            <div className={styles.menuModal__nav}>
              {headerNav.map((item) => (
                <Button
                  type='nav'
                  to={item.to}
                  onClick={toggleMenu}
                  key={item.id}
                  className={styles.menuModal__navItem}>
                  {t(`${item.title}`)}
                </Button>
              ))}
            </div>
            <Button type='donate' className={styles.menuModal__button} onClick={toggleModal} />
          </Container>
        </div>
      </div>
    </div>,
    document.body,
  );
};
