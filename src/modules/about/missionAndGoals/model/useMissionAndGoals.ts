import { useSuspenseQuery } from '@tanstack/react-query';
import { getMissionAndGoals } from '../api';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const useMissionAndGoals = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['mission-and-goals'],
    queryFn: getMissionAndGoals,
  });
  const { tField } = useLocalized();

  return { missionAndGoals: data, tField };
};
