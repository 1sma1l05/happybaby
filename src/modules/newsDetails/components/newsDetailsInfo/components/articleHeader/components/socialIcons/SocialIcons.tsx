import styles from './SocialIcons.module.scss';
import { socials } from '@/shared/consts';

export const SocialIcons = () => {
    return (
        <div className={styles['social-icons']}>
            {socials.map(({ id, Icon }) => (
                <div className={styles['social-icons__item']}>
                    <Icon key={id} />
                </div>
            ))}
        </div>
    );
};

