import styles from './Photo.module.scss';
import { env } from '@/shared/config';
import { Photo } from '@/modules/projectDetails/model';

export const PhotoItem = ({ file }: Photo) => {
    const displayFile = env.MEDIA_BASE_URL + file;
    return (
        <div className={styles['photo__item']}>
            <img src={displayFile} alt="image" />
        </div>
    );
};

