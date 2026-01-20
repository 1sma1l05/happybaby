import styles from './MainInfo.module.scss';
import { Typography } from '@/shared/ui';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { PublicationDetailsType } from '@/modules/newsDetails/model';
import { parseHtmlToTypography } from '@/shared/lib';

interface MainInfoProps {
    newsDetails: PublicationDetailsType
}

export const MainInfo = ({ newsDetails }: MainInfoProps) => {
    const { tField } = useLocalized();
    const content = tField(newsDetails, 'content');
    return (
        <div className={styles['main-info']}>
            <Typography color='gray-950' variant='h5' weight='regular' className={styles['main-info__content']}>
                {content && parseHtmlToTypography(content, 'gray-950', 'h5')}
            </Typography>
        </div>
    );
};

