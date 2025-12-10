import styles from './MobileMenuModal.module.scss';
import { createPortal } from 'react-dom';
import { FC, useEffect } from 'react';
import classNames from 'classnames';
import { Button, Container } from '@/shared/ui';
import { IconCancelCircle, MainLogo } from '@/shared/assets';
import { headerNav } from '@/shared/constants/consts';

interface MobileMenuModalProps {
  className?: string;
  isMenuOpen?: boolean;
  handleToggle?: () => void;
}

export const MobileMenuModal: FC<MobileMenuModalProps> = ({ className, isMenuOpen, handleToggle }) => {
  useEffect(() => {
    console.log('Modal', isMenuOpen);
  }, [isMenuOpen]);

  return createPortal(
    <div className={classNames(className, styles.menuModal, isMenuOpen ? styles['menuModal--open'] : styles['menuModal--close'])}>
      <div className={styles.menuModal__header}>
        <Container className={styles.menuModal__headerContainer}>
          <MainLogo className={styles.menuModal__mainLogo} />
          <IconCancelCircle className={styles.menuModal__iconCancel} onClick={handleToggle} />
        </Container>
      </div>
      <div className={styles.menuModal__content}>
        <Container classNameWrapper={styles.menuModal__contentContainerWrapper} className={styles.menuModal__contentContainer}>
          <div className={styles.menuModal__nav}>
            {headerNav.map((item) => (
              <Button key={item.title} variant='nav' to={item.to} className={styles.menuModal__navItem}>
                {item.title}
              </Button>
            ))}
          </div>
          <Button variant='primary' className={styles.menuModal__button}>
            Пожертвовать
          </Button>
        </Container>
      </div>
    </div>,
    document.body,
  );
};
