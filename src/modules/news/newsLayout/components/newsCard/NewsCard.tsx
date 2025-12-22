import { useNavigate } from 'react-router-dom';
import { NewsCardType } from '@/shared/types';
import { CardSecondary } from '@/shared/ui';

interface NewsCardProps {
  newsCard: NewsCardType;
}

export const NewsCard = ({ newsCard }: NewsCardProps) => {
  const navigate = useNavigate();
  return <CardSecondary newsCard={newsCard} onClick={() => navigate(`/news/${newsCard.id}`)} />;
};
