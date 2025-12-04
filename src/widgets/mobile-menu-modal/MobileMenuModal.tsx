import { Button, Container } from '@/shared/ui';
import styles from './MobileMenuModal.module.scss';
import { IconCancelCircle, MainLogo } from '@/shared/assets';
import { FC, useEffect } from 'react';
import classNames from 'classnames';
import { createPortal } from 'react-dom';

interface MobileMenuModalProps {
    className?: string;
    isMenuOpen?: boolean;
    handleToggle?: () => void;
}

export const MobileMenuModal: FC<MobileMenuModalProps> = ({ className, isMenuOpen, handleToggle }) => {

    useEffect(() => {
        console.log('Modal', isMenuOpen)
    }, [isMenuOpen])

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
                        <Button type='nav' to='/' className={styles.menuModal__navItem}>
                            О фонде
                        </Button>
                        <Button type='nav' to='/' className={styles.menuModal__navItem}>
                            Проекты
                        </Button>
                        <Button type='nav' to='/' className={styles.menuModal__navItem}>
                            Новости
                        </Button>
                        <Button type='nav' to='/' className={styles.menuModal__navItem}>
                            Отчёты
                        </Button>
                        <Button type='nav' to='/' className={styles.menuModal__navItem}>
                            Галерея
                        </Button>
                    </div>
                    <Button type='details' className={styles.menuModal__button}>Пожертвовать</Button>
                </Container>
            </div>
        </div>,
        document.body
    );
};

