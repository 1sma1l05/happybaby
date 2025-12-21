import { SliderItem } from './SliderItem';
import { useSlider } from '../../model/useSlider';
import { SliderSecondary } from '@/components';

export const SliderItems = () => {
  const { sliderItems, isMobile, isTablet } = useSlider();
  return (
    <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
      {sliderItems.map((item) => (
        <SliderItem sliderItem={item} />
      ))}
    </SliderSecondary>
  );
};
