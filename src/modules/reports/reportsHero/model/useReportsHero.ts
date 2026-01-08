import { env } from '@/shared/config/env';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { getReportsHero } from '../api';
import { useSuspenseQuery } from '@tanstack/react-query';
import reportsHeroBackground from '@/shared/assets/images/reports-hero-background.jpg';

export const useReportsHero = () => {
    const { data } = useSuspenseQuery({
        queryKey: ['reports'],
        queryFn: getReportsHero
    });
    const background = data.cover ? env.MEDIA_BASE_URL + data.cover : reportsHeroBackground;
    const { tField } = useLocalized();
    const name = tField(data, 'name');
    console.log(data)
    return { background, name }
};
