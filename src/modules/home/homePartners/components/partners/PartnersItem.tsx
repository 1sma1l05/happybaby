import { PartnersItemType } from '../../model';
import { SliderCardSecondary } from '@/shared/ui';

interface PartnersItemProps {
  partnersItem: PartnersItemType;
}

export const PartnersItem = ({ partnersItem }: PartnersItemProps) => {
  return <SliderCardSecondary {...partnersItem} />;
};
