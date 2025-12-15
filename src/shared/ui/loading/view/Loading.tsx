import './Loading.scss';
import { LoadingProps } from 'shared/ui/loading/types/types';

export const Loading = ({ size = 'medium' }: LoadingProps) => {
  return (
    <div className={`dots-loading ${size}`}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
};
