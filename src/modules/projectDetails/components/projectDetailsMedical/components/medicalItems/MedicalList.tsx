import styles from './Medical.module.scss';
import { Carusel } from '@/shared/ui';
import { IsDocument } from '@/modules/projectDetails/model';
import { breakpoints, useMediaQuery } from '@/shared/lib';
import { env } from '@/shared/config/env';

interface MedicalItemsProps {
  medicalList: IsDocument[];
}

export const MedicalList = ({ medicalList }: MedicalItemsProps) => {
  const isMobile = useMediaQuery(breakpoints.mobile);
  const isTablet = useMediaQuery(breakpoints.tablet);
  return (
    <Carusel slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
      {medicalList.map((item) => (
        <div key={item.id} className={styles['medical-conclusion-slider__image']}>
          <img src={env.MEDIA_BASE_URL + item.file} alt='image' />
        </div>
      ))}
    </Carusel>
  );
};
