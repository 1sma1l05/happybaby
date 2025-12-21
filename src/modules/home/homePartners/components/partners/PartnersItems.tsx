import { PartnersItem } from './PartnersItem';
import { usePartners } from '../../model';
import { SliderSecondary } from '@/components';

export const PartnersItems = () => {
  const { partnersItems, isMobile, isTablet } = usePartners();
  return (
    <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 4} centerPadding='60px'>
      {partnersItems.map((item) => (
        <PartnersItem key={item.id} partnersItem={item} />
      ))}
    </SliderSecondary>
  );
};
