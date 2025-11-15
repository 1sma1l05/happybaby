import styles from './Footer.module.scss';
import { Container, MainLogo, Typography } from '@/shared/ui';
import { IconInstagram } from '@/shared/assets';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles['footer__top-block']}>
        <Container className={styles.footer__container}>
          <div className={styles.footer__content}>
            <MainLogo />
            <div className={styles.footer__socials}>
              <div className={styles['footer__socials-item']}>
                <IconInstagram />
              </div>
              <div className={styles['footer__socials-item']}>
                <IconInstagram />
              </div>
              <div className={styles['footer__socials-item']}>
                <IconInstagram />
              </div>
              <div className={styles['footer__socials-item']}>
                <IconInstagram />
              </div>
              <div className={styles['footer__socials-item']}>
                <IconInstagram />
              </div>
            </div>
          </div>
          <div className={styles.footer__sitemap}>
            <Typography
              variant='bodyText1'
              className={styles['footer__sitemap-title']}
            >
              Карта сайта
            </Typography>
            <ul className={styles['footer__sitemap-items']}>
              <Typography
                variant='bodyText2'
                className={styles['footer__sitemap-item']}
              >
                О Фонде
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__sitemap-item']}
              >
                Проекты
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__sitemap-item']}
              >
                Новости и события
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__sitemap-item']}
              >
                Отчеты
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__sitemap-item']}
              >
                Галерея
              </Typography>
            </ul>
          </div>
          <div className={styles.footer__contacts}>
            <Typography
              variant='bodyText1'
              className={styles['footer__contacts-title']}
            >
              Контакты
            </Typography>
            <ul className={styles['footer__contacts-items']}>
              <Typography
                variant='bodyText2'
                className={styles['footer__contacts-item']}
              >
                Г. Кант, ул. Восточная 18А
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__contacts-item']}
              >
                obf.radost.rebenka2025@gmail.com
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__contacts-item']}
              >
                (+996)550975976
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__contacts-item']}
              >
                (+996)501975976
              </Typography>
            </ul>
          </div>
          <div className={styles.footer__details}>
            <Typography
              variant='bodyText1'
              className={styles['footer__details-title']}
            >
              Наши реквизиты
            </Typography>
            <div className={styles['footer__details-items']}>
              <Typography
                variant='bodyText2'
                className={styles['footer__details-item']}
              >
                ИНН 01902201910270
              </Typography>
              <Typography
                variant='bodyText2'
                className={styles['footer__details-item']}
              >
                PC 1091905638320138
              </Typography>
            </div>
            <div className={styles['footer__details-map']}></div>
          </div>
          <Typography variant='bodyText2' className={styles.footer__text}>
            © 2025. Все права защищены. Политика конфиденциальности.
          </Typography>
        </Container>
      </div>
      <div className={styles['footer__bottom-block']}>
        <Typography variant='bodyText1' className={styles.footer__copyright}>
          MADE BY GEEKSPRO
        </Typography>
      </div>
    </footer>
  );
};
