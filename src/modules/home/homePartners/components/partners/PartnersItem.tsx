import { Partner, usePartners } from '../../model';
import { SliderCardSecondary } from '@/shared/ui';

interface PartnersItemProps {
  partnersItem: Partner;
}

export const PartnersItem = ({ partnersItem }: PartnersItemProps) => {
  const { tField } = usePartners();
  const title = tField(partnersItem, 'title');
  
  return <SliderCardSecondary title={title} {...partnersItem} />;
};
