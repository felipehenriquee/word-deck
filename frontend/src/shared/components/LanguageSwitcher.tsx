import { useId } from 'react'
import { useTranslation } from 'react-i18next'

import { SUPPORTED_LANGUAGES, type Language } from '@/i18n'

/** Seletor de idioma (EN / PT-BR). A escolha é salva no localStorage pelo i18n. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const id = useId()

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label htmlFor={id} className="text-[13px] font-bold text-muted">
        {t('language.label')}
      </label>
      <select
        id={id}
        value={i18n.resolvedLanguage}
        onChange={(e) => i18n.changeLanguage(e.target.value as Language)}
        className="h-11 rounded-full border border-line bg-white px-3 text-[14px] font-semibold text-ink outline-none focus-visible:border-brand-purple"
      >
        {SUPPORTED_LANGUAGES.map((lng) => (
          <option key={lng} value={lng}>
            {t(`language.${lng}`)}
          </option>
        ))}
      </select>
    </div>
  )
}
