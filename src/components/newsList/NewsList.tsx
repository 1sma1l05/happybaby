import styles from './NewsList.module.scss';
import { NewsCardType } from '@/shared/types';
import { CardSecondary } from '@/shared/ui';
import { useNavigate } from 'react-router-dom';

interface NewsListProps {
    newsList: NewsCardType[];
}

export const NewsList = ({ newsList }: NewsListProps) => {
    const navigate = useNavigate();
    return (
        <div className={styles['news-list']}>
            {newsList.map(item => (
                <CardSecondary item={item} onClick={() => navigate(`/news/${item.id}`)} />
            ))}
        </div>
    );
};

