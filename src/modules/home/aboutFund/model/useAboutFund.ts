import { useMissionAndGoals } from '@/modules/about/missionAndGoals/model';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const useAboutFund = () => {
  const { missionAndGoals } = useMissionAndGoals();
  const { tField } = useLocalized();

  return { missionAndGoals, tField };
};
