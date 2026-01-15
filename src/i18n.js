import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import ar from './locales/ar.json';
import ur from './locales/ur.json';
import bn from './locales/bn.json';
import hi from './locales/hi.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      ur: { translation: ur },
      bn: { translation: bn },
      hi: { translation: hi }
    },
    lng: 'ar',
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false
    }
  });

/**
 * Localizes numbers based on the language.
 * Converts digits to Arabic-Indic digits for Arabic and Urdu.
 */
export const formatNumber = (num, lng) => {
  if (num === undefined || num === null) return '';
  const s = num.toString();
  if (lng === 'ar' || lng === 'ur') {
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return s.replace(/\d/g, (d) => arabicDigits[d]);
  }
  return s;
};

export default i18n;
