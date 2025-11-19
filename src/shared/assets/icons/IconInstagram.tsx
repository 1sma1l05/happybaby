import { FC } from 'react';

interface IconInstagramProps {
        className?: string;
}

export const IconInstagram: FC<IconInstagramProps> = ({ className }) => {
        return (
                <svg
                        className={className}
                        xmlns='http://www.w3.org/2000/svg'
                        width='27'
                        height='27'
                        viewBox='0 0 27 27'
                        fill='none'
                >
                        <path
                                d='M0.648438 13.1494C0.648438 7.25686 0.648438 4.31058 2.47902 2.48C4.3096 0.649414 7.25588 0.649414 13.1484 0.649414C19.041 0.649414 21.9873 0.649414 23.8179 2.48C25.6484 4.31058 25.6484 7.25686 25.6484 13.1494C25.6484 19.042 25.6484 21.9882 23.8179 23.8188C21.9873 25.6494 19.041 25.6494 13.1484 25.6494C7.25588 25.6494 4.3096 25.6494 2.47902 23.8188C0.648438 21.9882 0.648438 19.042 0.648438 13.1494Z'
                                stroke='currentColor'
                                strokeWidth='1.29872'
                                strokeLinejoin='round'
                        />
                        <path
                                d='M19.3125 12.9834C19.3125 16.2971 16.6262 18.9834 13.3125 18.9834C9.99879 18.9834 7.3125 16.2971 7.3125 12.9834C7.3125 9.66969 9.99879 6.9834 13.3125 6.9834C16.6262 6.9834 19.3125 9.66969 19.3125 12.9834Z'
                                stroke='currentColor'
                                strokeWidth='1.29872'
                        />
                        <path
                                d='M20.3945 5.9126L20.3826 5.9126'
                                stroke='currentColor'
                                strokeWidth='1.73163'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                        />
                </svg>
        );
};
