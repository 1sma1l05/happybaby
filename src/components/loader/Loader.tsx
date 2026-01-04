import styles from './Loader.module.scss';

export const Loader = () => {
    return (
        <div className={styles['loader']}>
            <div className={styles['loader__dots']}>
                <div className={styles['loader__dots-item']}></div>
                <div className={styles['loader__dots-item']}></div>
                <div className={styles['loader__dots-item']}></div>
                <div className={styles['loader__dots-item']}></div>
            </div>
        </div>
    );
};

