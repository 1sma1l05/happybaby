import styles from './ArticleHeader.module.scss';
import { ArticleMeta, SocialIcons } from "./components";

interface ArticleHeaderProps {
    formatted_date: string
}

export const ArticleHeader = ({ formatted_date }: ArticleHeaderProps) => {
    return (
        <div className={styles['article-header']}>
            <ArticleMeta formatted_date={formatted_date} />
            <SocialIcons />
        </div>
    );
};

