import styles from './DonateDetailsModal.module.scss';
import { FC } from 'react';

interface DonateDetailsModalProps {
  toggleModal?: () => void;
}

export const DonateDetailsModal: FC<DonateDetailsModalProps> = ({
  toggleModal,
}) => {
  return (
    <div className={styles['modal-background']} onClick={toggleModal}>
      <div
        className={styles['modal']}
        onClick={(e) => e.stopPropagation()}
      ></div>
    </div>
  );
};
