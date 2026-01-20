import styles from './HomePage.module.scss';
import { useEffect, useState } from 'react';
import { DonateDetailsModal, DonateWidget } from '@/components';
import { AboutFund, Hero, Faq, KeyPrograms, Partners } from '@/modules/home';
import { Modal } from '@/shared/ui';

export const HomePage = () => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const threshold = scrollHeight * 0.06;
      const scrolled = window.scrollY;
      setIsVisible(scrolled > threshold);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  return (
    <div className={styles['home-page']}>
      <Hero />
      <AboutFund />
      <KeyPrograms />
      <Partners />
      <Faq />
      {isVisible && <DonateWidget toggleModal={() => setOpenModal(true)} />}
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <DonateDetailsModal toggleModal={() => setOpenModal(false)} />
        </Modal>
      )}
    </div>
  );
};
