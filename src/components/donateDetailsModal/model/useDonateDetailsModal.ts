import { useState } from 'react';
import { useLocalized } from '@/shared/lib/i18n/useLocalized';
import { useTranslation } from 'react-i18next';
import { useDonationInfo } from '@/modules/donationInfo/model';

export const useDonateDetailsModal = () => {
    const { t } = useTranslation();
    const { donationInfo } = useDonationInfo();
    const { tField } = useLocalized();
    const founder_name = tField(donationInfo, 'founder_name');
    const { inn, current_account, qr_code } = donationInfo;
    const [copiedField, setCopiedField] = useState<null | 'inn' | 'current_account'>(null);

    const handleCopy = async (text: string, field: 'inn' | 'current_account') => {
        await navigator.clipboard.writeText(text);
        setCopiedField(field);

        setTimeout(() => setCopiedField(null), 1500);
    };

    return { t, founder_name, inn, current_account, qr_code, handleCopy, copiedField }
};
