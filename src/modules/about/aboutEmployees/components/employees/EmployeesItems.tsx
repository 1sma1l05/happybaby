import { EmployeesItem } from './EmployeesItem';
import { useEmployees } from '../../model/useEmployees';
import { Carusel } from '@/shared/ui';

export const EmployeesItems = () => {
  const { employeesItems, isMobile, isTablet } = useEmployees();
  return (
    <Carusel slidesToShow={isMobile ? 1 : isTablet ? 2 : 3} centerPadding='35px'>
      {employeesItems.map((item) => (
        <EmployeesItem employees={item} />
      ))}
    </Carusel>
  );
};
