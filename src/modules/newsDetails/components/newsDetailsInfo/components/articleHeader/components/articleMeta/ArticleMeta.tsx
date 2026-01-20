import styles from './ArticleMeta.module.scss';
import { Typography } from "@/shared/ui";

interface ArticleMetaProps {
    formatted_date: string
}

export const ArticleMeta = ({ formatted_date }: ArticleMetaProps) => {
    return (
        <div className={styles['article-meta']}>
            <Typography color='gray-950' variant='h5' weight='medium' className={styles['article-meta__item']}>
                {formatted_date}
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

