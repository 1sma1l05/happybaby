import styles from '../../Footer.module.scss';
import { MainLogo } from '@/shared/assets';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { Socials } from '@/shared/ui';

export const Content = () => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    return (
        <div className={styles.footer__content}>
            <MainLogo className={styles['footer__main-logo']} />
            {!isMobile && <Socials />}
        </div>
    );
};

