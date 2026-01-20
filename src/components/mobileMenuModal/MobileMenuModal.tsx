import styles from './MobileMenuModal.module.scss';
import { FC } from 'react';
import classNames from 'classnames';
import { createPortal } from 'react-dom';
import { IconCancelCircle, MainLogo } from '@/shared/assets';
import { Button, Container } from '@/shared/ui';
import { headerNav } from '@/shared/consts/consts';
import { useTranslation } from 'react-i18next';

interface MobileMenuModalProps {
  className?: string;
  isMenuOpen?: boolean;
  handleToggle?: () => void;
  toggleModal?: () => void;
}

export const MobileMenuModal: FC<MobileMenuModalProps> = ({ className, isMenuOpen, handleToggle, toggleModal }) => {
  const { t } = useTranslation();
  return createPortal(
    <div className={classNames(styles['menuModal__wrapper'], !isMenuOpen && styles['menuModal__wrapper--close'])} onClick={handleToggle}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={classNames(className, styles.menuModal, isMenuOpen ? styles['menuModal--open'] : styles['menuModal--close'])}
      >
        <div className={styles.menuModal__header}>
          <Container className={styles.menuModal__headerContainer}>
            <MainLogo className={styles.menuModal__mainLogo} onClick={handleToggle} to='/' />
            <IconCancelCircle className={styles.menuModal__iconCancel} onClick={handleToggle} />
          </Container>
        </div>
        <div className={styles.menuModal__content}>
          <Container classNameWrapper={styles.menuModal__contentContainerWrapper} className={styles.menuModal__contentContainer}>
            <div className={styles.menuModal__nav}>
              {headerNav.map((item) => (
                <Button type='nav' to={item.to} onClick={handleToggle} key={item.id} className={styles.menuModal__navItem}>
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
