import styles from './SiteMap.module.scss';
import { useTranslation } from 'react-i18next';
import { Typography } from '@/shared/ui';
import { headerNav } from '@/shared/consts';

export const SiteMap = () => {
  const { t } = useTranslation();

  return (
    <div className={styles['footer__sitemap']}>
      <Typography color='gray-950' variant='h5' weight='semibold'>
        {t('footer.siteMap')}
      </Typography>
      <ul className={styles['footer__sitemap-items']}>
        {headerNav.map((item) => (
          <Typography color='gray-950' variant='bodyText' weight='regular' className={styles['footer__sitemap-item']} onNavigate={item.to} key={item.id}>
            {t(`${item.title}`)}
          </Typography>
        ))}
      </ul>
    </div>
  );
};
