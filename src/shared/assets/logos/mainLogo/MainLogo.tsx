import styles from './MainLogo.module.scss';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import mainLogo from '@/shared/assets/images/main-logo.png';
import { useHero } from '@/modules/home/hero/model';

interface MainLogoProps {
  className?: string;
  to?: string;
  onClick?: () => void;
}

export const MainLogo = ({ className, to, onClick }: MainLogoProps) => {
  const navigate = useNavigate();
  const { hero } = useHero();
  const logo = hero.logo ? hero.logo : mainLogo;

  const handleOnClick = () => {
    if (to && onClick) {
      onClick();
      navigate(to);
    } else if (to) {
      navigate(to);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={classNames(
        hero.logo ? styles['main-logo'] : styles['main-logo--fallback'],
        className,
      )}
      onClick={handleOnClick}>
      <img src={logo} alt='image' />
    </div>
  );
};
