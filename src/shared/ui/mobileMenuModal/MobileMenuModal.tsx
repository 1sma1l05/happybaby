import { Button, Container } from '@/shared/ui';
import styles from './MobileMenuModal.module.scss';
import { IconCancelCircle, MainLogo } from '@/shared/assets';
import { FC, useEffect } from 'react';
import classNames from 'classnames';
import { createPortal } from 'react-dom';
import { headerNav } from '@/shared/consts/consts';

interface MobileMenuModalProps {
    className?: string;
    isMenuOpen?: boolean;
    handleToggle?: () => void;
}

export const MobileMenuModal: FC<MobileMenuModalProps> = ({ className, isMenuOpen, handleToggle }) => {
    return createPortal(
        <div className={classNames(className, styles.menuModal, isMenuOpen ? styles['menuModal--open'] : styles['menuModal--close'])}>
            <div className={styles.menuModal__header}>
                <Container className={styles.menuModal__headerContainer}>
                    <MainLogo className={styles.menuModal__mainLogo} onClick={handleToggle} to='/' />
                    <IconCancelCircle className={styles.menuModal__iconCancel} onClick={handleToggle} />
                </Container>
            </div>
            <div className={styles.menuModal__content}>
                <Container classNameWrapper={styles.menuModal__contentContainerWrapper} className={styles.menuModal__contentContainer}>
                    <div className={styles.menuModal__nav}>
                        {headerNav.map(item => <Button type='nav' to={item.to} onClick={handleToggle} key={item.id} className={styles.menuModal__navItem}>{item.title}</Button>)}
                    </div>
                    <Button type='details' className={styles.menuModal__button}>Пожертвовать</Button>
                </Container>
            </div>
        </div>,
        document.body
    );
};

