import styles from './ArticleMeta.module.scss';
import { Typography } from "@/shared/ui";

export const ArticleMeta = () => {
    return (
        <div className={styles['article-meta']}>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['article-meta__item']}>
                28.09.2024
            </Typography>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['article-meta__item']}>
                Интервью
            </Typography>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['article-meta__item']}>
                Автор : Айжан Айтиева
            </Typography>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['article-meta__item']}>
                Поделиться :
            </Typography>
        </div>
    );
};

