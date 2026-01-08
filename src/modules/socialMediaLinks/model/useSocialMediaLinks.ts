import { useSuspenseQuery } from '@tanstack/react-query';
import { getSocialMediaLinks } from '../api';

export const useSocialMediaLinks = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['socialMediaLinks'],
    queryFn: getSocialMediaLinks,
  });
  return { socialMediaLinks: data };
};
