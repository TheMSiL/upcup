import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '../languages/en';
import ru from '../languages/ru';
import iv from '../languages/iv';
import { LANGUAGE_LIST } from 'constant/language';

const resources = {
	[LANGUAGE_LIST.EN]: { translation: en },
	[LANGUAGE_LIST.RU]: { translation: ru },
	[LANGUAGE_LIST.IV]: { translation: iv },
};

const i18nConfig = {
	resources,
	fallbackLng: LANGUAGE_LIST.EN,
	lng: LANGUAGE_LIST.EN,
	supportedLngs: Object.values(LANGUAGE_LIST),
	interpolation: {
		escapeValue: false,
	},
	detection: {
		order: ['navigator'],
		checkWhitelist: true,
	},
};

try {
	i18n.use(LanguageDetector).use(initReactI18next).init(i18nConfig);
} catch (error) {
	console.error('Failed to initialize i18n:', error);
}

export default i18n;
