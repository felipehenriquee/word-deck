import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { BoosterPack } from '@/features/cards/components/BoosterPack'
import { cardService } from '@/features/cards/services/cardService'
import { useDeckStore } from '@/features/cards/store/deckStore'
import type { WordCardData } from '@/features/cards/types/card'
import { AppTopBar } from '@/shared/components/AppTopBar'
import { PageTitle } from '@/shared/components/PageTitle'
import { PillLink } from '@/shared/components/PillButton'

export function ShopPage() {
  const { t } = useTranslation()
  const fetchDeck = useDeckStore((state) => state.fetchDeck)
  const addCards = useDeckStore((state) => state.addCards)

  const [booster, setBooster] = useState<{ key: number; cards: WordCardData[] } | null>(null)
  const [opened, setOpened] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadBooster = useCallback(async () => {
    setError(null)
    setOpened(false)
    try {
      const cards = await cardService.openBooster()
      setBooster((prev) => ({ key: (prev?.key ?? 0) + 1, cards }))
    } catch (err) {
      setError((err as Error).message)
    }
  }, [])

  useEffect(() => {
    // Garante o deck carregado antes de somar as cartas novas a ele.
    fetchDeck()
    loadBooster()
  }, [fetchDeck, loadBooster])

  function handleOpen() {
    if (!booster) return
    addCards(booster.cards)
    setOpened(true)
  }

  return (
    <>
      <AppTopBar backTo="/" />

      <main className="mt-6 flex flex-col items-center gap-4">
        <PageTitle title={t('shop.title')} subtitle={t('shop.subtitle')} />

        {error && (
          <p
            role="alert"
            className="rounded-[14px] bg-tint px-4 py-3 text-center text-[14px] font-semibold"
          >
            {t('shop.loadError', { error })}
          </p>
        )}

        {booster && (
          <BoosterPack
            key={booster.key}
            cards={booster.cards}
            onOpen={handleOpen}
            allowReset
            onReset={loadBooster}
            resetLabel={t('shop.openAnother')}
          />
        )}

        <p aria-live="polite" className="min-h-6 text-center text-[14px] font-semibold text-muted">
          {opened && t('shop.added')}
        </p>
        {opened && (
          <PillLink to="/deck" variant="secondary" size="md">
            {t('shop.viewDeck')}
          </PillLink>
        )}
      </main>
    </>
  )
}
