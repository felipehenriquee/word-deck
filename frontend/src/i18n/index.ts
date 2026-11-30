import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import { en } from '@/i18n/locales/en'
import { ptBR } from '@/i18n/locales/pt-BR'

export const SUPPORTED_LANGUAGES = ['en', 'pt-BR'] as const
export type Language = (typeof SUPPORTED_LANGUAGES)[number]

/** Inglês é o padrão; a escolha do usuário fica salva no localStorage. */
export const DEFAULT_LANGUAGE: Language = 'en'
const STORAGE_KEY = 'language'

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && (SUPPORTED_LANGUAGES as readonly string[]).includes(stored)) {
      return stored as Language
    }
  } catch {
    // localStorage indisponível (modo privado etc.): fica no padrão.
  }
  return DEFAULT_LANGUAGE
}

function syncHtmlLang(lng: string) {
  document.documentElement.lang = lng
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    'pt-BR': { translation: ptBR },
  },
  lng: readStoredLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  interpolation: { escapeValue: false }, // o React já escapa
})

syncHtmlLang(i18n.language)

i18n.on('languageChanged', (lng) => {
  syncHtmlLang(lng)
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // ignora: só perde a preferência entre sessões
  }
})

export default i18n
