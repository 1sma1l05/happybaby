import { env } from '@/shared/config/env';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getReportsHero } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import documentsHeroBackground from '@/shared/assets/images/reports-hero-background.jpg';

export const useDocumentsHero = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['documents'],
        queryFn: getReportsHero
    });
    const background = data.cover ? env.MEDIA_BASE_URL + data.cover : documentsHeroBackground;
    const { tField } = useLocalized();
    const name = tField(data, 'name');
    return { background, name }
};
