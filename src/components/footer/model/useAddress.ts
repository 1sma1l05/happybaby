import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getAddress } from '../api/';
import { useSuspenseQuery } from '@tanstack/react-query';

export const useAddress = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['address'],
    queryFn: getAddress,
  });
  const { tField } = useLocalized();
  return { address: data, tField };
};
