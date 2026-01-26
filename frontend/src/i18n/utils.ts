import { TranslationKey } from './index';

// Helper function to get nested translation keys
export const getNestedTranslationKey = (path: string): TranslationKey => {
  return path as TranslationKey;
};

// Helper function to create namespaced translation keys
export const createTranslationKeys = <T extends Record<string, any>>(
  namespace: string,
  keys: T
): Record<keyof T, TranslationKey> => {
  const result: any = {};
  
  Object.keys(keys).forEach(key => {
    result[key] = `${namespace}.${key}` as TranslationKey;
  });
  
  return result;
};

// Common translation key shortcuts
export const CommonKeys = {
  // Common actions
  ok: 'common.ok' as TranslationKey,
  cancel: 'common.cancel' as TranslationKey,
  save: 'common.save' as TranslationKey,
  edit: 'common.edit' as TranslationKey,
  delete: 'common.delete' as TranslationKey,
  add: 'common.add' as TranslationKey,
  remove: 'common.remove' as TranslationKey,
  search: 'common.search' as TranslationKey,
  loading: 'common.loading' as TranslationKey,
  error: 'common.error' as TranslationKey,
  success: 'common.success' as TranslationKey,
  retry: 'common.retry' as TranslationKey,
  back: 'common.back' as TranslationKey,
  next: 'common.next' as TranslationKey,
  close: 'common.close' as TranslationKey,
  confirm: 'common.confirm' as TranslationKey,
  submit: 'common.submit' as TranslationKey,
};

export const AuthKeys = createTranslationKeys('auth', {
  login: '',
  register: '',
  email: '',
  password: '',
  confirmPassword: '',
  forgotPassword: '',
  loginSuccess: '',
  loginError: '',
  registerSuccess: '',
  registerError: '',
});

export const NavigationKeys = createTranslationKeys('navigation', {
  home: '',
  profile: '',
  settings: '',
  about: '',
  help: '',
  logout: '',
});

export const SettingsKeys = createTranslationKeys('settings', {
  language: '',
  theme: '',
  notifications: '',
  privacy: '',
  changeLanguage: '',
  selectLanguage: '',
});

export const ErrorKeys = createTranslationKeys('errors', {
  networkError: '',
  serverError: '',
  unknownError: '',
  validationError: '',
  permissionDenied: '',
  notFound: '',
  timeout: '',
});

export const ValidationKeys = createTranslationKeys('validation', {
  required: '',
  invalidFormat: '',
  tooShort: '',
  tooLong: '',
  invalidEmail: '',
  invalidPhone: '',
});
