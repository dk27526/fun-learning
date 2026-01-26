
### 1. Basic Usage with Hooks

```tsx
import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from '@/i18n/context';

const MyComponent = () => {
  const { t } = useTranslation();
  
  return (
    <View>
      <Text>{t('common.hello')}</Text>
      <Text>{t('auth.login')}</Text>
    </View>
  );
};
```

### 2. Using the T Component

```tsx
import { T } from '@/i18n/components';

const MyComponent = () => (
  <View>
    <T i18nKey="common.loading" style={{ fontSize: 16 }} />
    <T i18nKey="auth.welcome" />
  </View>
);
```

### 3. Language Switcher

```tsx
import { LanguageSwitcher } from '@/i18n/components';

const SettingsScreen = () => (
  <View>
    <LanguageSwitcher showFlag={true} />
  </View>
);
```

### 4. Programmatic Language Change

```tsx
import { useLanguage } from '@/i18n/context';

const LanguageButton = () => {
  const { language, setLanguage } = useLanguage();
  
  const toggleLanguage = async () => {
    const newLang = language === 'en' ? 'vi' : 'en';
    await setLanguage(newLang);
  };
  
  return (
    <TouchableOpacity onPress={toggleLanguage}>
      <Text>Current: {language}</Text>
    </TouchableOpacity>
  );
};
```
