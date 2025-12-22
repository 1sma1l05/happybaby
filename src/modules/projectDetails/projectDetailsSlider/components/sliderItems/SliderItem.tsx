import { SliderCardTertiaryType } from '@/shared/types';
import { SliderCardTertiary } from '@/shared/ui';

interface SliderItemProps {
  sliderItem: SliderCardTertiaryType;
}

export const SliderItem = ({ sliderItem }: SliderItemProps) => {
  return <SliderCardTertiary {...sliderItem} />;
};
