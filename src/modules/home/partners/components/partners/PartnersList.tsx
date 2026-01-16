import { Carusel } from '@/shared/ui';
import { usePartners } from '../../model';
import { PartnersItem } from './PartnersItem';

export const PartnersList = () => {
  const { partners, isMobile, isTablet } = usePartners();
  const sortedPartners = [...partners].sort((a, b) => a.order - b.order);
  return (
    <Carusel slidesToShow={isMobile ? 1 : isTablet ? 2 : 4} centerPadding='60px'>
      {sortedPartners.map((item) => (
        < PartnersItem key={item.id} partnersItem={item} />
      ))}
    </Carusel>
  );
};
