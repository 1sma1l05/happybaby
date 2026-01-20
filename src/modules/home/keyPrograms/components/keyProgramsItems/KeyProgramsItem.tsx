import styles from './KeyPrograms.module.scss';
import { env } from '@/shared/config/env';
import { ProjectType } from '@/shared/types';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { Button, Typography } from '@/shared/ui';

interface KeyProgramsItemProps {
  keyProgramsItem: ProjectType;
}

export const KeyProgramsItem = ({ keyProgramsItem }: KeyProgramsItemProps) => {
  const { tField } = useLocalized();
  const title = tField(keyProgramsItem, 'title');
  const { photo } = keyProgramsItem;

  return (
    <div className={styles['key-programs-item']}>
      <div className={styles['key-programs-item__background-wrapper']}>
        <img
          src={env.MEDIA_BASE_URL + photo}
          alt='image'
          className={styles['key-programs-item__background']}
        />
      </div>
      <Typography
        color='white-100'
        variant='h4'
        weight='bold'
        className={styles['key-programs-item__title']}>
        {title}
      </Typography>
      <Button type='details' className={styles['key-programs-item__button']} />
    </div>
  );
};
