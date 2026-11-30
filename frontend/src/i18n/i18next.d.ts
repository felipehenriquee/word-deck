import 'i18next'

import type { en } from '@/i18n/locales/en'

// Tipa as chaves do `t()` a partir do inglês: chave inexistente vira erro de compilação.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: typeof en }
  }
}
