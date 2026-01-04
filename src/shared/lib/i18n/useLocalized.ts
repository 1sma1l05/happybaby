import { useTranslation } from 'react-i18next'
import { getLocalizedField } from './getLocalizedField'
import { Language } from '@/shared/config/languages'

export const useLocalized = () => {
    const { i18n } = useTranslation()
    const lang = i18n.language as Language

    const tField = <T>(
        item: T | undefined,
        field: string
    ): string => {
        return getLocalizedField(item as any, field, lang)
    }

    return { tField, lang }
}
