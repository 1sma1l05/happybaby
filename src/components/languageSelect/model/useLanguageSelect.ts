import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Lang } from './types';

export const useLanguageSelect = () => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false)

    const [lang, setLang] = useState<'ru' | 'en'>(
        localStorage.getItem('lang') === 'en' ? 'en' : 'ru'
    );

    const toggle = () => setIsOpen(prev => !prev)

    const changeLang = (value: 'ru' | 'en') => {
        setLang(value)
        setIsOpen(false)
        i18n.changeLanguage(value)
        localStorage.setItem('lang', value)
    }

    return { isOpen, toggle, lang, changeLang }
};
