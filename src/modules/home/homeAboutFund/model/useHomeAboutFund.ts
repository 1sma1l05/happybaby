import { useAboutFundItems } from '@/modules/about/aboutFundItems/model';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';

export const useHomeAboutFund = () => {
  const { aboutFundItems } = useAboutFundItems();
  const { tField } = useLocalized();

  return { aboutFundItems, tField };
};
