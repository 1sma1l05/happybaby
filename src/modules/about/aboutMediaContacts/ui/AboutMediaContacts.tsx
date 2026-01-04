import styles from './AboutMediaContacts.module.scss';
import { useMediaContacts } from '../model';
import { Container, Typography } from '@/shared/ui';
import { IconCall, IconMail } from '@/shared/assets';

export const AboutMediaContacts = () => {
  const { name, email, phone, t } = useMediaContacts();
  return (
    <section className={styles['media-contacts']}>
      <Container>
        <Typography color='brown' variant='h2' weight='semibold' className={styles['media-contacts__title']}>
          {t('about.mediaContacts')}
        </Typography>
        <div className={styles['media-contacts__items']}>
          <div className={styles['media-contacts__item']}>
            <Typography color='gray-950' variant='h4' weight='regular' className={styles['media-contacts__item-text']}>
              {name}
            </Typography>
          </div>
          <div className={styles['media-contacts__item']}>
            <IconMail />
            <Typography color='gray-950' variant='h4' weight='regular' className={styles['media-contacts__item-text']}>
              {email}
            </Typography>
          </div>
          <div className={styles['media-contacts__item']}>
            <IconCall />
            <Typography color='gray-950' variant='h4' weight='regular' className={styles['media-contacts__item-text']}>
              {phone}
            </Typography>
          </div>
        </div>
      </Container>
    </section>
  );
};
