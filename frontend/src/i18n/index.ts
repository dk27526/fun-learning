import { getLocales } from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import translation files
import en from './locales/en.json';
import vi from './locales/vi.json';

export type SupportedLanguage = 'en' | 'vi';
export type TranslationKey = keyof typeof en;

// Available translations
const translations = {
  en,
  vi,
} as const;

// Language storage key
const LANGUAGE_STORAGE_KEY = '@app_language';

// Default fallback language
const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

// Get supported languages list
export const SUPPORTED_LANGUAGES: SupportedLanguage[] = Object.keys(translations) as SupportedLanguage[];

// Get device locale and map to supported language
export const getDeviceLanguage = (): SupportedLanguage => {
  const deviceLocales = getLocales();
  const deviceLanguage = deviceLocales[0]?.languageCode;
  
  // Check if device language is supported
  if (deviceLanguage && SUPPORTED_LANGUAGES.includes(deviceLanguage as SupportedLanguage)) {
    return deviceLanguage as SupportedLanguage;
  }
  
  return DEFAULT_LANGUAGE;
};

// Get stored language from AsyncStorage
export const getStoredLanguage = async (): Promise<SupportedLanguage> => {
  try {
    const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (storedLanguage && SUPPORTED_LANGUAGES.includes(storedLanguage as SupportedLanguage)) {
      return storedLanguage as SupportedLanguage;
    }
  } catch (error) {
    console.warn('Error getting stored language:', error);
  }
  
  return getDeviceLanguage();
};

// Store language preference
export const storeLanguage = async (language: SupportedLanguage): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    console.warn('Error storing language:', error);
  }
};

// Get translation for a key
export const getTranslation = (language: SupportedLanguage, key: TranslationKey): string => {
  const translation = translations[language]?.[key];
  
  // Fallback to English if translation not found
  if (!translation && language !== DEFAULT_LANGUAGE) {
    return translations[DEFAULT_LANGUAGE][key] || key;
  }
  
  return translation || key;
};

// Get all translations for a language
export const getTranslations = (language: SupportedLanguage) => {
  return translations[language] || translations[DEFAULT_LANGUAGE];
};

// Language display names
export const LANGUAGE_NAMES: Record<SupportedLanguage, string> = {
  en: 'English',
  vi: 'Tiếng Việt',
};

export { translations };
