import styles from './Partners.module.scss';
import { Partner, usePartners } from '../../model';
import { Typography } from '@/shared/ui';

interface PartnersItemProps {
  partnersItem: Partner;
}

export const PartnersItem = ({ partnersItem }: PartnersItemProps) => {
  const { tField } = usePartners();
  const title = tField(partnersItem, 'title');
  const { logo } = partnersItem;
  return (
    <div className={styles['partners-item']}>
      <div className={styles['partners-item__logo']}>
        <img src={logo} alt='img' />
      </div>
      <Typography color='gray-950' variant='h4' weight='semibold' className={styles['partners-item__title']}>
        {title}
      </Typography>
    </div>
  );
};
