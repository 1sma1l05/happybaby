import { NewsItemType } from '@/shared/types';

export type NewsRelatedType = {
  count: number;
  next: string;
  previous: string | null;
  results: NewsItemType[];
};
