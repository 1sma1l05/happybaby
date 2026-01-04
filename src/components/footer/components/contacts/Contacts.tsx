import classNames from 'classnames';
import styles from '../../Footer.module.scss';
import { Typography } from '@/shared/ui';
import { useTranslation } from 'react-i18next';

export const Contacts = () => {
    const { t } = useTranslation();
    return (
        <div className={classNames(styles.footer__contacts, styles.footer__column)}>
            <Typography color='gray-950' variant='h5' weight='semibold' className={classNames(styles['footer__contacts-title'], styles['footer__column-title'])}>
                {t('footer.contacts')}
            </Typography>
            <ul className={classNames(styles['footer__contacts-items'], styles['footer__column-items'])}>
                {/* <Typography
                    color='gray-950'
                    variant='bodyText'
                    weight='regular'
                    className={classNames(styles['footer__contacts-item'], styles['footer__column-item'])}
                    onNavigate='/'
                    key={index}>
                    <IconContacts />
                    {i}
                </Typography> */}
            </ul>
        </div>
    );
};

