import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { useDeckStore } from '@/features/cards/store/deckStore'
import { DeckStack } from '@/features/home/components/DeckStack'
import { AppTopBar } from '@/shared/components/AppTopBar'
import { PillLink } from '@/shared/components/PillButton'

export function HomePage() {
  const { t } = useTranslation()
  const cards = useDeckStore((state) => state.cards)
  const loaded = useDeckStore((state) => state.loaded)
  const fetchDeck = useDeckStore((state) => state.fetchDeck)

  useEffect(() => {
    fetchDeck()
  }, [fetchDeck])

  return (
    <>
      <AppTopBar />

      <main className="mt-10 flex flex-col items-center overflow-x-clip sm:mt-14">
        <DeckStack count={loaded ? cards.length : null} />

        <nav
          aria-label={t('home.actions')}
          className="mt-10 flex w-full flex-wrap justify-center gap-4"
        >
          <PillLink to="/shop" className="w-full xs:w-auto">
            {t('home.shop')}
          </PillLink>
          <PillLink to="/train" variant="secondary" className="w-full xs:w-auto">
            {t('home.train')}
          </PillLink>
          <PillLink to="/collection" variant="secondary" className="w-full xs:w-auto">
            {t('home.collection')}
          </PillLink>
        </nav>
      </main>
    </>
  )
}
