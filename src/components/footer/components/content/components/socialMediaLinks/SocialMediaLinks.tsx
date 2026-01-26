import styles from './SocialMediaLinks.module.scss';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { useSocialMediaLinks } from '@/modules/socialMediaLinks/model/useSocialMediaLinks';

interface SocialMediaLinksProps {
  className?: string;
}

export const SocialMediaLinks = ({ className }: SocialMediaLinksProps) => {
  const { socialMediaLinks } = useSocialMediaLinks();
  if (socialMediaLinks.length > 0)
    return (
      <div className={classNames(styles['social-media-links'], className)}>
        {socialMediaLinks.map((item) => (
          <Link
            target='_blank'
            rel='noopener noreferrer'
            to={item.url}
            key={item.id}
            className={styles['social-media-links__item']}>
            <div
              className={classNames(
                styles['social-media-links__item-icon'],
                styles[`social-media-links__item-icon--${item.kind.title}`],
              )}>
              <img src={item.kind.icon} alt='icon' />
            </div>
          </Link>
        ))}
      </div>
    );
};
