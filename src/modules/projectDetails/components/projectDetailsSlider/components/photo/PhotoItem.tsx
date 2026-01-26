import styles from './Photo.module.scss';
import { Photo } from '@/modules/projectDetails/model';

export const PhotoItem = ({ file }: Photo) => {
  return (
    <div className={styles['photo__item']}>
      <img src={file} alt='image' />
    </div>
  );
};
