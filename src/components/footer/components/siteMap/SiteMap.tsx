import styles from '../../Footer.module.scss';
import { Typography } from '@/shared/ui';
import classNames from 'classnames';
import { headerNav } from '@/shared/consts';
import { useTranslation } from 'react-i18next';

export const SiteMap = () => {
    const { t } = useTranslation();
    return (
        <div className={classNames(styles.footer__sitemap, styles.footer__column)}>
            <Typography color='gray-950' variant='h5' weight='semibold' className={classNames(styles['footer__sitemap-title'], styles['footer__column-title'])}>
                {t('footer.siteMap')}
            </Typography>
            <ul className={classNames(styles['footer__sitemap-items'], styles['footer__column-items'])}>
                {headerNav.map((item) => (
                    <Typography
                        color='gray-950'
                        variant='bodyText'
                        weight='regular'
                        className={classNames(styles['footer__sitemap-item'], styles['footer__column-item'])}
                        onNavigate={item.to}
                        key={item.id}>
                        {t(`${item.title}`)}
                    </Typography>
                ))}
            </ul>
        </div>
    );
};

