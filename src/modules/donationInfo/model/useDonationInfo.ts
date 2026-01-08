import { useSuspenseQuery } from '@tanstack/react-query';
import { getDonationInfo } from '../api';

export const useDonationInfo = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['donationInfo'],
    queryFn: getDonationInfo,
  });
  return { donationInfo: data };
};
