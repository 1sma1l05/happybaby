import styles from './Albums.module.scss';
import { AlbumType } from '../../model';
import { Typography } from '@/shared/ui';
import { useNavigate } from 'react-router-dom';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

interface AlbumsItemProps {
    albumsItem: AlbumType;
}

export const AlbumsItem = ({ albumsItem }: AlbumsItemProps) => {
    const navigate = useNavigate();
    const { tField } = useLocalized();
    const title = tField(albumsItem, 'title');
    return (
        <div className={styles['albums__item']} style={{ backgroundImage: `url(${albumsItem.cover})` }} onClick={() => navigate(`/gallery/albums/${albumsItem.slug}`)}>
            <Typography color='white-100' variant='bodyText' weight='regular'>{albumsItem.items_count} фото</Typography>
            <Typography color='white-100' variant='h5' weight='regular' className={styles['albums__item-title']}>{title}</Typography>
        </div>
    );
};

