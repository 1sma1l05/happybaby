import { Container, Typography } from '@/shared/ui';
import styles from './GalleryMain.module.scss';
import { NavLink, Outlet } from 'react-router-dom';
import { paths } from '@/shared/consts';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

export const GalleryMain = () => {
    const { t } = useTranslation();
    return (
        <section className={styles['gallery-main']}>
            <Container>
                <nav className={styles['gallery-main__nav']}>
                    <NavLink
                        to={paths.gallery.albums.albumsMain}
                        end
                        preventScrollReset
                        className={({ isActive }) => classNames(styles['gallery-main__nav-item'], isActive && styles['gallery-main__nav-item--isActive'])}
                    >
                        <Typography color='brown-45' variant='h3' weight='bold' className={styles['text']}>{t('gallery.albums')}</Typography>
                    </NavLink>
                    <NavLink
                        to={paths.gallery.videos.videosMain}
                        end
                        preventScrollReset
                        className={({ isActive }) => classNames(styles['gallery-main__nav-item'], isActive && styles['gallery-main__nav-item--isActive'])}
                    >
                        <Typography color='brown-45' variant='h3' weight='bold' className={styles['text']}>{t('gallery.videos')}</Typography>
                    </NavLink>
                    <NavLink
                        to={paths.gallery.photos.photosMain}
                        end
                        preventScrollReset
                        className={({ isActive }) => classNames(styles['gallery-main__nav-item'], isActive && styles['gallery-main__nav-item--isActive'])}
                    >
                        <Typography color='brown-45' variant='h3' weight='bold' className={styles['text']}>{t('gallery.photos')}</Typography>
                    </NavLink>
                </nav>
                <div className={styles['gallery-main__outlet']}>
                    <Outlet />
                </div>
            </Container>
        </section>
    );
};
