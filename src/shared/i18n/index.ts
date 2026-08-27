import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { useLocaleStore } from '@/shared/store/locale.store';

import en from './en.json';
import hi from './hi.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
  },
  lng: useLocaleStore.getState().locale,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

useLocaleStore.subscribe((state) => {
  if (i18n.language !== state.locale) i18n.changeLanguage(state.locale);
});

export { i18n };
