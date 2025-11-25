import styles from './DonateWidget.module.scss';
import donateWidgetImg from '../../shared/assets/images/donate-widget.png';
import { FC } from 'react';
import classNames from 'classnames';

interface DonateWidgetProps {
  className?: string;
  toggleModal?: () => void;
}

export const DonateWidget: FC<DonateWidgetProps> = ({
  className,
  toggleModal,
}) => {
  return (
    <>
      <div
        className={classNames(styles['donate-widget'], className)}
        onClick={toggleModal}
      >
        <img
          src={donateWidgetImg}
          alt='img'
          className={styles['donate-widget__img']}
        />
        <p className={styles['donate-widget__text']}>Пожертвовать</p>
      </div>
    </>
  );
};
