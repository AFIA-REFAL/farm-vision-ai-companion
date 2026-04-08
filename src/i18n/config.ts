import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import hi from './locales/hi.json';
import te from './locales/te.json';
import es from './locales/es.json';
import bn from './locales/bn.json';
import pa from './locales/pa.json';
import mr from './locales/mr.json';
import ta from './locales/ta.json';
import kn from './locales/kn.json';
import gu from './locales/gu.json';
import pt from './locales/pt.json';
import fr from './locales/fr.json';
import ur from './locales/ur.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      te: { translation: te },
      es: { translation: es },
      bn: { translation: bn },
      pa: { translation: pa },
      mr: { translation: mr },
      ta: { translation: ta },
      kn: { translation: kn },
      gu: { translation: gu },
      pt: { translation: pt },
      fr: { translation: fr },
      ur: { translation: ur },
    },
    lng: localStorage.getItem('preferredLanguage') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;