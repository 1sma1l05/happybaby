import { ReportsHero } from '@/modules/reports';
import styles from './ReportsPage.module.scss';

export const ReportsPage = () => {
  return (
    <div className={styles['reports-page']}>
      <ReportsHero />
    </div>
  );
};
