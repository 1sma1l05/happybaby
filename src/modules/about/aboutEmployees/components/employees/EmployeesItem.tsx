import { EmployeesItemType } from '../../model';
import { SliderCardTertiary } from '@/shared/ui';

interface EmployeesItemProps {
  employees: EmployeesItemType;
}

export const EmployeesItem = ({ employees }: EmployeesItemProps) => {
  return <SliderCardTertiary {...employees} />;
};
