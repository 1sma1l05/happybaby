import styles from './MedicalItems.module.scss';
import { useMedical } from '../../model/useMedical';
import { SliderSecondary } from '@/components';

export const MedicalItems = () => {
  const { medicalItems, isMobile, isTablet } = useMedical();

  return (
    <SliderSecondary slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
      {medicalItems.map((item) => (
        <div key={item.id} className={styles['medical-conclusion-slider__image']}>
          <img src={item.image} alt='image' />
        </div>
      ))}
    </SliderSecondary>
  );
};
