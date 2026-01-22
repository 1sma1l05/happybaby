import styles from './Icons.module.scss';
import { CSSProperties, FC } from 'react';
import classNames from 'classnames';

interface IconProps {
  onClick?: () => void;
  style?: CSSProperties;
  className?: string;
}

// IconArrow
export const IconArrow: FC<IconProps & { direction: 'up' | 'down' | 'right' }> = ({ onClick, style, className, direction }) => {
  const RenderContent = () => {
    switch (direction) {
      case 'up':
        return <path d='M18 15C18 15 13.5811 9.00001 12 9C10.4188 8.99999 6 15 6 15' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />;
      case 'down':
        return <path d='M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />;
      case 'right':
        return (
          <>
            <path d='M20 11.9998L4 11.9998' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
            <path d='M15 17C15 17 20 13.3176 20 12C20 10.6824 15 7 15 7' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
          </>
        );
    }
  };
  return (
    <svg className={classNames(styles['icon'], styles['icon-arrow'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <RenderContent />
    </svg>
  );
};

// IconCancelCircle
export const IconCancelCircle: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-cancel-circle'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <path d='M14.9994 15L9 9M9.00064 15L15 9' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z' stroke='#292929' strokeWidth='1.5' />
    </svg>
  );
};

// IconCircleArrow
export const IconCircleArrow: FC<IconProps & { direction: 'up' | 'right' | 'down' | 'left' }> = ({ onClick, style, className, direction }) => {
  const RenderContent = () => {
    switch (direction) {
      case 'up':
        return (
          <>
            <circle cx='12' cy='12' r='10' stroke='#292929' strokeWidth='1.5' />
            <path d='M16 13.5C16 13.5 13.054 10.5 12 10.5C10.9459 10.5 8 13.5 8 13.5' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
          </>
        );
      case 'right':
        return (
          <>
            <circle cx='12' cy='12' r='10' stroke='#292929' strokeWidth='1.5' />
            <path d='M10.5 8C10.5 8 13.5 10.946 13.5 12C13.5 13.0541 10.5 16 10.5 16' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
          </>
        );
      case 'down':
        return (
          <>
            <circle cx='12' cy='12' r='10' stroke='#292929' strokeWidth='1.5' />
            <path d='M16 10.5C16 10.5 13.054 13.5 12 13.5C10.9459 13.5 8 10.5 8 10.5' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
          </>
        );
      case 'left':
        return (
          <>
            <circle cx='12' cy='12' r='10' stroke='#292929' strokeWidth='1.5' />
            <path d='M13.5 16C13.5 16 10.5 13.054 10.5 12C10.5 10.9459 13.5 8 13.5 8' stroke='#292929' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
          </>
        );
    }
  };
  return (
    <svg className={classNames(styles['icon'], styles['icon-circle-arrow'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' fill='none'>
      <RenderContent />
    </svg>
  );
};

// IconDownloadCircle
export const IconDownloadCircle: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-download-circle'], className)} xmlns='http://www.w3.org/2000/svg' style={style} onClick={onClick} width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <circle cx='12' cy='12' r='10' stroke='#292929' strokeWidth='1.5' />
      <path
        d='M9 15.25C8.58579 15.25 8.25 15.5858 8.25 16C8.25 16.4142 8.58579 16.75 9 16.75V16V15.25ZM15 16.75C15.4142 16.75 15.75 16.4142 15.75 16C15.75 15.5858 15.4142 15.25 15 15.25V16V16.75ZM14.5567 11.6309C14.8343 11.3234 14.81 10.8492 14.5025 10.5716C14.195 10.2941 13.7208 10.3184 13.4433 10.6259L14 11.1284L14.5567 11.6309ZM13.0607 12.1691L13.6174 12.6716L13.6174 12.6716L13.0607 12.1691ZM10.9393 12.1691L10.3826 12.6716L10.9393 12.1691ZM10.5567 10.6259C10.2792 10.3184 9.80496 10.2941 9.49747 10.5716C9.18999 10.8492 9.16572 11.3234 9.44325 11.6309L10 11.1284L10.5567 10.6259ZM12.75 7C12.75 6.58579 12.4142 6.25 12 6.25C11.5858 6.25 11.25 6.58579 11.25 7H12H12.75ZM9 16V16.75H15V16V15.25H9V16ZM14 11.1284L13.4433 10.6259L12.5039 11.6666L13.0607 12.1691L13.6174 12.6716L14.5567 11.6309L14 11.1284ZM10.9393 12.1691L11.4961 11.6666L10.5567 10.6259L10 11.1284L9.44325 11.6309L10.3826 12.6716L10.9393 12.1691ZM13.0607 12.1691L12.5039 11.6666C12.2393 11.9597 12.091 12.1215 11.9752 12.2195C11.8727 12.3061 11.9007 12.25 12 12.25V13V13.75C12.41 13.75 12.7183 13.5554 12.9435 13.3651C13.1553 13.186 13.382 12.9324 13.6174 12.6716L13.0607 12.1691ZM10.9393 12.1691L10.3826 12.6716C10.618 12.9324 10.8447 13.186 11.0565 13.3651C11.2817 13.5554 11.59 13.75 12 13.75V13V12.25C12.0993 12.25 12.1273 12.3061 12.0248 12.2195C11.909 12.1215 11.7607 11.9597 11.4961 11.6666L10.9393 12.1691ZM12 13H12.75V7H12H11.25V13H12Z'
        fill='#292929'
      />
    </svg>
  );
};

// IconAlertCircle
export const IconAlertCircle: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-alert-circle'], className)} style={style} onClick={onClick} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#292929" stroke-width="1.5" />
      <path d="M11.992 15H12.001" stroke="#292929" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 12L12 8" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}

// IconHelpCircle
export const IconHelpCircle: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-help-circle'], className)} style={style} onClick={onClick} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#292929" stroke-width="1.5" />
      <path d="M10 9C10 7.89543 10.8954 7 12 7C13.1046 7 14 7.89543 14 9C14 9.39815 13.8837 9.76913 13.6831 10.0808C13.0854 11.0097 12 11.8954 12 13V13.5" stroke="#292929" stroke-width="1.5" stroke-linecap="round" />
      <path d="M11.992 17H12.001" stroke="#292929" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}

// IconPlayCircle
export const IconPlayCircle: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-play-circle'], className)} style={style} onClick={onClick} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#292929" stroke-width="1.5" />
      <path d="M10 9C10 7.89543 10.8954 7 12 7C13.1046 7 14 7.89543 14 9C14 9.39815 13.8837 9.76913 13.6831 10.0808C13.0854 11.0097 12 11.8954 12 13V13.5" stroke="#292929" stroke-width="1.5" stroke-linecap="round" />
      <path d="M11.992 17H12.001" stroke="#292929" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}

// IconInstagram
export const IconInstagram: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-instagram'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='27' height='27' viewBox='0 0 27 27' fill='none'>
      <path
        d='M0.648438 13.1494C0.648438 7.25686 0.648438 4.31058 2.47902 2.48C4.3096 0.649414 7.25588 0.649414 13.1484 0.649414C19.041 0.649414 21.9873 0.649414 23.8179 2.48C25.6484 4.31058 25.6484 7.25686 25.6484 13.1494C25.6484 19.042 25.6484 21.9882 23.8179 23.8188C21.9873 25.6494 19.041 25.6494 13.1484 25.6494C7.25588 25.6494 4.3096 25.6494 2.47902 23.8188C0.648438 21.9882 0.648438 19.042 0.648438 13.1494Z'
        stroke='currentColor'
        strokeWidth='1.29872'
        strokeLinejoin='round'
      />
      <path d='M19.3125 12.9834C19.3125 16.2971 16.6262 18.9834 13.3125 18.9834C9.99879 18.9834 7.3125 16.2971 7.3125 12.9834C7.3125 9.66969 9.99879 6.9834 13.3125 6.9834C16.6262 6.9834 19.3125 9.66969 19.3125 12.9834Z' stroke='currentColor' strokeWidth='1.29872' />
      <path d='M20.3945 5.9126L20.3826 5.9126' stroke='currentColor' strokeWidth='1.73163' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
};

// IconFacebook
export const IconFacebook: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-facebook'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='18' height='22' viewBox='0 0 18 22' fill='none'>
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

// IconWhatsapp
export const IconWhatsapp: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-whatsapp'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32' fill='none'>
      <path
        d='M11.2223 16.9912L12.3092 15.6412C12.7673 15.0723 13.3336 14.5426 13.3779 13.785C13.3891 13.5936 13.2545 12.7345 12.9852 11.0164C12.8794 10.3412 12.249 10.2803 11.7029 10.2803C10.9914 10.2803 10.6356 10.2803 10.2823 10.4417C9.83571 10.6456 9.37725 11.2192 9.27664 11.6997C9.19704 12.0798 9.25619 12.3418 9.3745 12.8657C9.877 15.0911 11.0558 17.2889 12.8837 19.1168C14.7117 20.9447 16.9094 22.1235 19.1348 22.626C19.6587 22.7443 19.9207 22.8035 20.3008 22.7239C20.7814 22.6233 21.3549 22.1648 21.5588 21.7183C21.7202 21.3649 21.7202 21.0091 21.7202 20.2976C21.7202 19.7515 21.6593 19.1211 20.9841 19.0153C19.266 18.746 18.4069 18.6114 18.2155 18.6226C17.458 18.6669 16.9282 19.2332 16.3593 19.6913L15.0093 20.7783'
        stroke='currentColor'
        strokeWidth='1.29872'
      />
      <path
        d='M16 28.5C23.1797 28.5 29 22.6797 29 15.5C29 8.3203 23.1797 2.5 16 2.5C8.8203 2.5 3 8.3203 3 15.5C3 17.2925 3.3628 19.0003 4.01897 20.5539C4.38161 21.4126 4.56293 21.8419 4.58539 22.1664C4.60784 22.4908 4.51234 22.8477 4.32134 23.5616L3 28.5L7.9384 27.1787C8.65225 26.9877 9.00917 26.8922 9.33363 26.9146C9.65809 26.9371 10.0874 27.1184 10.946 27.481C12.4997 28.1372 14.2075 28.5 16 28.5Z'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
    </svg>
  );
};

// IconTikTok
export const IconTikTok: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-tiktok'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32' fill='none'>
      <path d='M3 16.5C3 10.6074 3 7.66117 4.83058 5.83058C6.66117 4 9.60744 4 15.5 4C21.3926 4 24.3388 4 26.1694 5.83058C28 7.66117 28 10.6074 28 16.5C28 22.3926 28 25.3388 26.1694 27.1694C24.3388 29 21.3926 29 15.5 29C9.60744 29 6.66117 29 4.83058 27.1694C3 25.3388 3 22.3926 3 16.5Z' stroke='currentColor' strokeWidth='1.29872' strokeLinejoin='round' />
      <path
        d='M13.7286 15.7767C14.0838 15.8262 14.4118 15.5783 14.4613 15.2231C14.5108 14.8679 14.263 14.5399 13.9078 14.4904L13.8182 15.1335L13.7286 15.7767ZM24 13.6077C24.3586 13.6077 24.6494 13.317 24.6494 12.9583C24.6494 12.5997 24.3586 12.309 24 12.309V12.9583V13.6077ZM18.8312 8C18.8312 7.64137 18.5405 7.35064 18.1818 7.35064C17.8232 7.35064 17.5325 7.64137 17.5325 8H18.1818H18.8312ZM18.1818 20.0417H17.5325C17.5325 22.4054 15.5602 24.3506 13.0909 24.3506V25V25.6494C16.2449 25.6494 18.8312 23.1548 18.8312 20.0417H18.1818ZM13.0909 25V24.3506C10.6217 24.3506 8.64936 22.4054 8.64936 20.0417H8H7.35064C7.35064 23.1548 9.9369 25.6494 13.0909 25.6494V25ZM8 20.0417H8.64936C8.64936 17.6779 10.6217 15.7327 13.0909 15.7327V15.0833V14.434C9.9369 14.434 7.35064 16.9286 7.35064 20.0417H8ZM13.0909 15.0833V15.7327C13.3078 15.7327 13.5207 15.7477 13.7286 15.7767L13.8182 15.1335L13.9078 14.4904C13.6406 14.4532 13.3679 14.434 13.0909 14.434V15.0833ZM24 12.9583V12.309C22.7555 12.309 21.4433 11.8133 20.4463 11.0023C19.4488 10.191 18.8312 9.12137 18.8312 8H18.1818H17.5325C17.5325 9.61704 18.4181 11.0266 19.6268 12.0098C20.836 12.9934 22.4329 13.6077 24 13.6077V12.9583ZM18.1818 8H17.5325V20.0417H18.1818H18.8312V8H18.1818Z'
        fill='currentColor'
      />
    </svg>
  );
};

// IconCopy
export const IconCopy: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-copy'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <path d='M6 11C6 8.172 6 6.757 6.879 5.879C7.757 5 9.172 5 12 5H15C17.828 5 19.243 5 20.121 5.879C21 6.757 21 8.172 21 11V16C21 18.828 21 20.243 20.121 21.121C19.243 22 17.828 22 15 22H12C9.172 22 7.757 22 6.879 21.121C6 20.243 6 18.828 6 16V11Z' stroke='currentColor' strokeWidth='1.5' />
      <path d='M6 19C5.20435 19 4.44129 18.6839 3.87868 18.1213C3.31607 17.5587 3 16.7956 3 16V10C3 6.229 3 4.343 4.172 3.172C5.344 2.001 7.229 2 11 2H15C15.7956 2 16.5587 2.31607 17.1213 2.87868C17.6839 3.44129 18 4.20435 18 5' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
};

// IconLocation
export const IconLocation: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-location'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <path d='M14.5 9C14.5 10.3807 13.3807 11.5 12 11.5C10.6193 11.5 9.5 10.3807 9.5 9C9.5 7.61929 10.6193 6.5 12 6.5C13.3807 6.5 14.5 7.61929 14.5 9Z' stroke='currentColor' strokeWidth='1.5' />
      <path d='M18.2222 17C19.6167 18.9885 20.2838 20.0475 19.8865 20.8999C19.8466 20.9854 19.7999 21.0679 19.7469 21.1467C19.1724 22 17.6875 22 14.7178 22H9.28223C6.31251 22 4.82765 22 4.25311 21.1467C4.20005 21.0679 4.15339 20.9854 4.11355 20.8999C3.71619 20.0475 4.38326 18.9885 5.77778 17' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M13.2574 17.4936C12.9201 17.8184 12.4693 18 12.0002 18C11.531 18 11.0802 17.8184 10.7429 17.4936C7.6543 14.5008 3.51519 11.1575 5.53371 6.30373C6.6251 3.67932 9.24494 2 12.0002 2C14.7554 2 17.3752 3.67933 18.4666 6.30373C20.4826 11.1514 16.3536 14.5111 13.2574 17.4936Z' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
};

// IconCall
export const IconCall: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-call'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <path
        d='M3.77762 11.9424C2.8296 10.2893 2.37185 8.93948 2.09584 7.57121C1.68762 5.54758 2.62181 3.57081 4.16938 2.30947C4.82345 1.77638 5.57323 1.95852 5.96 2.6524L6.83318 4.21891C7.52529 5.46057 7.87134 6.08139 7.8027 6.73959C7.73407 7.39779 7.26737 7.93386 6.33397 9.00601L3.77762 11.9424ZM3.77762 11.9424C5.69651 15.2883 8.70784 18.3013 12.0576 20.2224M12.0576 20.2224C13.7107 21.1704 15.0605 21.6282 16.4288 21.9042C18.4524 22.3124 20.4292 21.3782 21.6905 19.8306C22.2236 19.1766 22.0415 18.4268 21.3476 18.04L19.7811 17.1668C18.5394 16.4747 17.9186 16.1287 17.2604 16.1973C16.6022 16.2659 16.0661 16.7326 14.994 17.666L12.0576 20.2224Z'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
    </svg>
  );
};

// IconMail
export const IconMail: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-mail'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
      <path d='M2 6L8.91302 9.91697C11.4616 11.361 12.5384 11.361 15.087 9.91697L22 6' stroke='currentColor' strokeWidth='1.5' strokeLinejoin='round' />
      <path
        d='M2.01577 13.4756C2.08114 16.5412 2.11383 18.0739 3.24496 19.2094C4.37608 20.3448 5.95033 20.3843 9.09883 20.4634C11.0393 20.5122 12.9607 20.5122 14.9012 20.4634C18.0497 20.3843 19.6239 20.3448 20.7551 19.2094C21.8862 18.0739 21.9189 16.5412 21.9842 13.4756C22.0053 12.4899 22.0053 11.5101 21.9842 10.5244C21.9189 7.45886 21.8862 5.92609 20.7551 4.79066C19.6239 3.65523 18.0497 3.61568 14.9012 3.53657C12.9607 3.48781 11.0393 3.48781 9.09882 3.53656C5.95033 3.61566 4.37608 3.65521 3.24495 4.79065C2.11382 5.92608 2.08114 7.45885 2.01576 10.5244C1.99474 11.5101 1.99475 12.4899 2.01577 13.4756Z'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
    </svg>
  );
};

// IconTelegram
export const IconTelegram: FC<IconProps> = ({ onClick, style, className }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-telegram'], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='25' height='25' viewBox='0 0 25 25' fill='none'>
      <path
        d='M12.4855 16.0503L15.8619 19.8891C17.1129 21.3114 17.7383 22.0225 18.3931 21.8494C19.0478 21.6763 19.2723 20.7404 19.7213 18.8686L22.212 8.48532C22.9035 5.60242 23.2493 4.16097 22.4807 3.45C21.7121 2.73903 20.3798 3.26797 17.7153 4.32585L5.35353 9.23384C3.22245 10.0799 2.15691 10.503 2.08926 11.23C2.08234 11.3044 2.08223 11.3793 2.08892 11.4537C2.15434 12.181 3.21858 12.6076 5.34706 13.4608C6.31147 13.8473 6.79367 14.0406 7.13941 14.4108C7.17827 14.4524 7.21565 14.4955 7.25146 14.54C7.57001 14.9358 7.70595 15.4553 7.97782 16.4942L8.48662 18.4385C8.75117 19.4495 8.88345 19.955 9.2299 20.0239C9.57635 20.0928 9.87799 19.6737 10.4813 18.8354L12.4855 16.0503ZM12.4855 16.0503L12.1544 15.7053C11.7777 15.3126 11.5893 15.1163 11.5893 14.8724C11.5893 14.6284 11.7777 14.4321 12.1544 14.0394L15.8763 10.1605'
        stroke='currentColor'
        strokeWidth='1.29872'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

// ================================================================================ //
// IconCircleArrowBig
export const IconCircleArrowBig: FC<IconProps & { direction?: 'left' | 'right'; disabled?: boolean }> = ({ onClick, style, className, direction, disabled }) => {
  return (
    <svg className={classNames(styles['icon'], styles['icon-circle-arrow-big'], { [styles.disabled]: disabled }, styles[`icon-circle-arrow-big--${direction}`], className)} style={style} onClick={onClick} xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60' fill='none'>
      <circle cx='30' cy='30' r='25' transform='rotate(-180 30 30)' stroke='#442904' strokeWidth='1.5' />
      <path d='M33.7499 40C33.7499 40 26.25 32.6351 26.25 29.9999C26.25 27.3647 33.75 20 33.75 20' stroke='#442904' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
};

export const Spiner = () => {
  return (
    <div className={styles['loader']}>
      <span className={styles['spiner']}></span>
    </div>
  )
}