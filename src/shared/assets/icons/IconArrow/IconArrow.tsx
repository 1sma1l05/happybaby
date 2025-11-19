import styles from './IconArrow.module.scss';
import classNames from 'classnames';
import { CSSProperties, FC } from 'react';

interface IconProps {
  className?: string;
  style?: CSSProperties;
  direction: 'left' | 'right';
  onClick?: () => void;
}

export const IconArrow: FC<IconProps> = ({
  className,
  style,
  direction,
  onClick,
}) => {
  return (
    <svg
      className={classNames(
        styles['icon-arrow'],
        styles[`icon-arrow--${direction}`],
        className,
      )}
      style={style}
      onClick={onClick}
      xmlns='http://www.w3.org/2000/svg'
      width='60'
      height='60'
      viewBox='0 0 60 60'
      fill='none'
    >
      {direction === 'left' ? (
        <>
          <circle
            cx='30'
            cy='30'
            r='25'
            transform='rotate(-180 30 30)'
            stroke='#442904'
            strokeWidth='1.5'
          />
          <path
            d='M33.7499 40C33.7499 40 26.25 32.6351 26.25 29.9999C26.25 27.3647 33.75 20 33.75 20'
            stroke='#442904'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </>
      ) : (
        <>
          <circle cx='30' cy='30' r='25' stroke='#442904' strokeWidth='1.5' />
          <path
            d='M26.2501 20C26.2501 20 33.75 27.3649 33.75 30.0001C33.75 32.6353 26.25 40 26.25 40'
            stroke='#442904'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </>
      )}
    </svg>
  );
};
