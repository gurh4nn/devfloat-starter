import { getLocales } from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./en.json";
import tr from "./tr.json";

export const deviceLanguage = getLocales()?.[0]?.languageCode ?? "en";

i18n.use(initReactI18next).init({
  lng: deviceLanguage,
  fallbackLng: "en",
  resources: {
    en: { translation: en },
    tr: { translation: tr },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
