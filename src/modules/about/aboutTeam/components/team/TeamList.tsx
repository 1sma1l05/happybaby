import { TeamItem } from './TeamItem';
import { useTeam } from '../../model';
import { Carusel } from '@/shared/ui';

export const TeamList = () => {
  const { teamList, isMobile, isTablet } = useTeam();
  return (
    <Carusel slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
      {teamList.map((item) => (
        <TeamItem teamItem={item} />
      ))}
    </Carusel>
  );
};
