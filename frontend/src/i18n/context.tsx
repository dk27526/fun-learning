import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  SupportedLanguage, 
  TranslationKey, 
  getStoredLanguage, 
  storeLanguage, 
  getTranslation,
  getTranslations,
  getDeviceLanguage 
} from './index';

interface I18nContextType {
  language: SupportedLanguage;
  setLanguage: (language: SupportedLanguage) => Promise<void>;
  t: (key: TranslationKey) => string;
  translations: Record<string, any>;
  isLoading: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [language, setCurrentLanguage] = useState<SupportedLanguage>(getDeviceLanguage());
  const [isLoading, setIsLoading] = useState(true);

  // Initialize language from storage
  useEffect(() => {
    const initLanguage = async () => {
      try {
        const storedLanguage = await getStoredLanguage();
        setCurrentLanguage(storedLanguage);
      } catch (error) {
        console.warn('Error initializing language:', error);
        setCurrentLanguage(getDeviceLanguage());
      } finally {
        setIsLoading(false);
      }
    };

    initLanguage();
  }, []);

  // Change language function
  const setLanguage = async (newLanguage: SupportedLanguage): Promise<void> => {
    try {
      await storeLanguage(newLanguage);
      setCurrentLanguage(newLanguage);
    } catch (error) {
      console.warn('Error setting language:', error);
      throw error;
    }
  };

  // Translation function
  const t = (key: TranslationKey): string => {
    return getTranslation(language, key);
  };

  // Get all translations for current language
  const translations = getTranslations(language);

  const value: I18nContextType = {
    language,
    setLanguage,
    t,
    translations,
    isLoading,
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};

// Hook to use internationalization
export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};

// Hook to get translation function only
export const useTranslation = () => {
  const { t } = useI18n();
  return { t };
};

// Hook to get current language
export const useLanguage = () => {
  const { language, setLanguage } = useI18n();
  return { language, setLanguage };
};
