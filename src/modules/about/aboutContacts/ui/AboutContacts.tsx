import styles from './AboutContacts.module.scss';
import { useAboutContacts } from '../model';
import { IconCall, IconMail } from '@/shared/assets';
import { Container, Typography } from '@/shared/ui';

export const AboutContacts = () => {
  const { t, contacts } = useAboutContacts();
  if (!contacts) return;
  const { contact_person, email, phone } = contacts;

  return (
    <section className={styles['media-contacts']}>
      <Container>
        <Typography
          color='brown'
          variant='h2'
          weight='semibold'
          className={styles['media-contacts__title']}>
          {t('about.contacts')}
        </Typography>
        <div className={styles['media-contacts__items']}>
          {contact_person && (
            <div className={styles['media-contacts__item']}>
              <Typography
                color='gray-950'
                variant='h4'
                weight='regular'
                className={styles['media-contacts__item-text']}>
                {contact_person}
              </Typography>
            </div>
          )}
          {email && (
            <div className={styles['media-contacts__item']}>
              <IconMail />
              <Typography
                color='gray-950'
                variant='h4'
                weight='regular'
                className={styles['media-contacts__item-text']}>
                {email}
              </Typography>
            </div>
          )}
          {phone && (
            <div className={styles['media-contacts__item']}>
              <IconCall />
              <Typography
                color='gray-950'
                variant='h4'
                weight='regular'
                className={styles['media-contacts__item-text']}>
                {phone}
              </Typography>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};
