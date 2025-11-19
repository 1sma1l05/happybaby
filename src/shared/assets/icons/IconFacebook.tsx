import { FC } from 'react';

interface IconFacebookProps {
  className?: string;
}

export const IconFacebook: FC<IconFacebookProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns='http://www.w3.org/2000/svg'
      width='18'
      height='22'
      viewBox='0 0 18 22'
      fill='none'
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M1.99909 8.98275C0.88165 8.98275 0.648438 9.1746 0.648438 10.0939L0.648438 11.7605C0.648438 12.6798 0.881649 12.8716 1.99909 12.8716H4.70039V19.5383C4.70039 20.4576 4.9336 20.6494 6.05103 20.6494H8.75233C9.86977 20.6494 10.103 20.4576 10.103 19.5383V12.8716H13.1361C13.9836 12.8716 14.202 12.7361 14.4348 12.0658L15.0137 10.3991C15.4125 9.25077 15.1667 8.98275 13.715 8.98275H10.103V6.20497C10.103 5.59132 10.7077 5.09386 11.4536 5.09386H15.2978C16.4152 5.09386 16.6484 4.90201 16.6484 3.98275V1.76053C16.6484 0.841266 16.4152 0.649414 15.2978 0.649414L11.4536 0.649414C7.72392 0.649414 4.70039 3.13672 4.70039 6.20497V8.98275H1.99909Z'
        stroke='currentColor'
        strokeWidth='1.29872'
        strokeLinejoin='round'
      />
    </svg>
  );
};
