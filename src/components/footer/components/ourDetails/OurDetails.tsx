import classNames from 'classnames';
import styles from '../../Footer.module.scss';
import { Socials, Typography } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import { IconCopy } from '@/shared/assets/icons/Icons';
import { breakpoints, useMediaQuery } from '@/shared/lib';

export const OurDetails = () => {
    const isMobile = useMediaQuery(breakpoints.mobile);
    const { t } = useTranslation();
    return (
        <div className={classNames(styles.footer__details, styles.footer__column)}>
            <Typography color='gray-950' variant='h5' weight='semibold' className={classNames(styles['footer__details-title'], styles['footer__column-title'])}>
                {t('footer.ourDetails')}
            </Typography>
            <div className={classNames(styles['footer__details-items'], styles['footer__column-items'])}>
                <Typography color='gray-950' variant='bodyText' weight='regular' className={classNames(styles['footer__details-item'], styles['footer__column-item'])}>
                    ИНН 01902201910270
                    <IconCopy />
                </Typography>
                <Typography color='gray-950' variant='bodyText' weight='regular' className={classNames(styles['footer__details-item'], styles['footer__column-item'])}>
                    PC 1091905638320138
                    <IconCopy />
                </Typography>
            </div>
            {isMobile && <Socials />}
            <div className={styles['footer__details-map']}>
                {/* <img src={fakeMap} alt='img' /> */}
            </div>
        </div>
    );
};

