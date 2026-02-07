import styles from './SocialIcons.module.scss';
import { useSocialMediaLinks } from '@/modules/socialMediaLinks/model';

export const SocialIcons = () => {
  const { socialMediaLinks } = useSocialMediaLinks();

  return (
    <div className={styles['social-icons']}>
      {socialMediaLinks.map((item) => (
        <a
          href={item.url}
          target='_blank'
          rel='noopener noreferrer'
          className={styles['social-icons__item']}>
          <img src={item.kind.icon} alt='icon' />
        </a>
      ))}
    </div>
  );
};
