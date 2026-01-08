import { PartnersItem } from './PartnersItem';
import { usePartners } from '../../model';
import { Carusel } from '@/shared/ui';

export const PartnersItems = () => {
  const { partners, isMobile, isTablet } = usePartners();

  const sortedPartners = [...partners].sort((a, b) => a.order - b.order);

  return (
    <Carusel slidesToShow={isMobile ? 1 : isTablet ? 2 : 4} centerPadding='60px'>
      {sortedPartners.map((item) => (
        <PartnersItem key={item.id} partnersItem={item} />
      ))}
    </Carusel>
  );
};
