import { Language } from '@/shared/config/languages'

type LocalizedRecord = Record<string, any>

export const getLocalizedField = <T extends LocalizedRecord>(
    item: T | undefined,
    field: string,
    lang: Language,
    fallbackLang: Language = lang === 'en' ? 'ru' : 'en' 
): string => {
    if (!item) return ''

    const localizedKey = `${field}_${lang}`
    const fallbackKey = `${field}_${fallbackLang}`

    const value = item[localizedKey]
    const fallbackValue = item[fallbackKey]

    if (value != null && value.toString().trim() !== '') {
        return value.toString()
    }

    if (fallbackValue != null && fallbackValue.toString().trim() !== '') {
        return fallbackValue.toString()
    }

    return ''
}
