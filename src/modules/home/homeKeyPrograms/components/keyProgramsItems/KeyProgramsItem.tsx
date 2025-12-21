import { KeyProgramsItemType } from '../../model/types';
import { SliderCardPrimary } from '@/shared/ui';

interface KeyProgramsItemProps {
  keyProgramsItem: KeyProgramsItemType;
}

export const KeyProgramsItem = ({ keyProgramsItem }: KeyProgramsItemProps) => {
  return <SliderCardPrimary {...keyProgramsItem} />;
};
