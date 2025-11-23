import styles from './DonateWidget.module.scss';
import donateWidgetImg from '../../shared/assets/images/donate-widget.png';
import { DonateDetailsModal } from '../donate-details-modal/DonateDetailsModal';
import classNames from 'classnames';
import { FC, useState } from 'react';

interface DonateWidgetProps {
  className?: string;
}

export const DonateWidget: FC<DonateWidgetProps> = ({ className }) => {
  const [modal, setModal] = useState(false);

  const toggleModal = () => {
    setModal(!modal);
  };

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
      {modal && <DonateDetailsModal toggleModal={toggleModal} />}
    </>
  );
};
