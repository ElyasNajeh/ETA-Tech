import { createInstance } from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import type { Language } from './config'
import { ar } from './locales/ar'
import { en } from './locales/en'
import type { Copy } from './locales/types'

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: { site: Copy } }
  }
}

export const copy: Record<Language, Copy> = { en, ar }
export const i18n = createInstance()
void i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'ar'],
  resources: { en: { translation: { site: en } }, ar: { translation: { site: ar } } },
  initAsync: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
})

export function useCopy(language: Language): Copy {
  const { t } = useTranslation('translation', { lng: language, i18n })
  return t('site', { returnObjects: true }) as Copy
}
