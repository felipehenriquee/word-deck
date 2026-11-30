import { useTranslation } from 'react-i18next'

import { AppTopBar } from '@/shared/components/AppTopBar'
import { ComingSoonPanel } from '@/shared/components/ComingSoonPanel'
import { PageTitle } from '@/shared/components/PageTitle'
import { PillLink } from '@/shared/components/PillButton'

/** Treinar: escrever frases com as cartas e ganhar pontos. Lógica vem depois. */
export function TrainPage() {
  const { t } = useTranslation()
  return (
    <>
      <AppTopBar backTo="/" />
      <main className="mt-6 flex flex-col gap-8">
        <PageTitle title={t('train.title')} subtitle={t('train.subtitle')} />
        <ComingSoonPanel
          title={t('train.panelTitle')}
          description={t('train.panelDescription')}
          icon={
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 20 L8 19 L19 8 L16 5 L5 16 Z M14 7 L17 10" />
            </svg>
          }
        >
          <PillLink to="/deck" variant="secondary" size="md">
            {t('train.reviewDeck')}
          </PillLink>
        </ComingSoonPanel>
      </main>
    </>
  )
}
