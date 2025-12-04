import styles from './Socials.module.scss';
import { Link } from 'react-router-dom';
import { IconFacebook, IconInstagram, IconTelegram, IconTikTok, IconWhatsapp } from '@/shared/assets';

export const Socials = () => {
    return (
        <div className={styles.footer__socials}>
            <Link to='/' className={styles['footer__socials-item']}>
                <IconInstagram className={styles['footer__item-icon']} />
            </Link>
            <Link to='/' className={styles['footer__socials-item']}>
                <IconTikTok className={styles['footer__item-icon']} />
            </Link>
            <Link to='/' className={styles['footer__socials-item']}>
                <IconFacebook className={styles['footer__item-icon']} />
            </Link>
            <Link to='/' className={styles['footer__socials-item']}>
                <IconWhatsapp className={styles['footer__item-icon']} />
            </Link>
            <Link to='/' className={styles['footer__socials-item']}>
                <IconTelegram className={styles['footer__item-icon']} />
            </Link>
        </div>
    );
};

