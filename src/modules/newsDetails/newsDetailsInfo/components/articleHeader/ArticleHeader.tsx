import styles from './ArticleHeader.module.scss';
import { ArticleMeta, SocialIcons } from "./components";

export const ArticleHeader = () => {
    return (
        <div className={styles['article-header']}>
            <ArticleMeta />
            <SocialIcons />
        </div>
    );
};

