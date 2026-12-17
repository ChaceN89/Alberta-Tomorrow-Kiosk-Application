/**
  File: JournalPageSwitcher.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Nov 9, 2026

  Description:
  - Navigate between the title, Alberta discoveries, and started expedition pages.

  Usage:
  - Rendered in the JournalModal dialog header.

  Notes:
  - Permanent title and Alberta pages precede started expeditions.
 */

// React
import { useEffect, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Assets
import logo from '@/assets/expedition.svg'

// Application code
import { ExpeditionStatusText } from '@/components/modules/ExpeditionPeak'
import { ModuleTitle } from '@/components/modules/ModuleTitle'
import { useJournal } from '@/journal/context/useJournal'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { getExpeditionNumber, type JournalPage } from './journalPages'
import { BASE_POI_LIST } from '@/mapping/POIs/BasePOIList'
import { useAlbertaDiscoveries } from '@/save-data/alberta-discoveries/useAlbertaDiscoveries'

type JournalPageSwitcherProps = {
  pages: readonly JournalPage[]
  activePage: JournalPage
  activeIndex: number
  entryCount: number
}

export function JournalPageSwitcher({
  pages,
  activePage,
  activeIndex,
  entryCount,
}: JournalPageSwitcherProps) {
  //
  const { t } = useTranslation('journal')
  //
  const { getExpeditionProgress } = useExpeditionProgress()
  const { selectPage } = useJournal()
  const { discoveries } = useAlbertaDiscoveries()
  const discoveryProgress = t('alberta.progress', {
    completed: BASE_POI_LIST.filter((poi) => Object.hasOwn(discoveries, poi.id))
      .length,
    total: BASE_POI_LIST.length,
  })
  const switcherRef = useRef<HTMLDivElement>(null)
  const switcherButtonRef = useRef<HTMLButtonElement>(null)

  // the open/closed state of the page list
  const [isListOpen, setIsListOpen] = useState(false)

  useEffect(() => {
    if (!isListOpen) return

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!switcherRef.current?.contains(event.target as Node)) {
        setIsListOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () =>
      document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [isListOpen])

  const goToPage = (page: JournalPage) => {
    selectPage(page.id)
    setIsListOpen(false)
  }

  const goByOffset = (offset: number) => {
    goToPage(pages[(activeIndex + offset + pages.length) % pages.length])
  }

  return (
    <div
      ref={switcherRef}
      className="journal-page-inset relative z-10 shrink-0 border-b border-line p-4 md:pr-6"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isListOpen) {
          event.preventDefault()
          event.stopPropagation()
          setIsListOpen(false)
          switcherButtonRef.current?.focus()
        }
      }}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="button-secondary w-12 shrink-0 px-0"
          aria-label={t('previous')}
          disabled={pages.length < 2}
          onClick={() => goByOffset(-1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className="relative min-w-0 flex-1">
          <button
            ref={switcherButtonRef}
            type="button"
            className="flex min-h-12 w-full min-w-0 items-center justify-between gap-3 rounded-xl border-2 border-line px-4 py-2 text-left hover:bg-canvas"
            aria-expanded={isListOpen}
            aria-controls="journal-page-list"
            onClick={() => setIsListOpen((open) => !open)}
          >
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-muted">
                {activePage.kind === 'expedition'
                  ? t('expeditionNumber', {
                      number: getExpeditionNumber(pages, activePage),
                      total: entryCount,
                    })
                  : activePage.kind === 'alberta'
                    ? discoveryProgress
                    : activePage.kind === 'achievements'
                      ? t('achievements.about')
                      : t('titlePage')}
              </span>
              <span className="block truncate font-semibold">
                {activePage.kind === 'expedition' ? (
                  <ModuleTitle module={activePage.module} />
                ) : activePage.kind === 'alberta' ? (
                  t('alberta.title')
                ) : activePage.kind === 'achievements' ? (
                  t('achievements.title')
                ) : (
                  t('aboutNav')
                )}
              </span>
            </span>
            <span aria-hidden="true">{isListOpen ? '▴' : '▾'}</span>
          </button>

          {isListOpen && (
            <ul
              id="journal-page-list"
              aria-label={t('expeditionList')}
              className="journal-page-list absolute inset-x-0 top-full z-20 mt-2 max-h-[min(40rem,80dvh)] overflow-y-auto rounded-xl p-2 scrollbar-thin"
            >
              {pages.map((page, index) => {
                const progress =
                  page.kind === 'expedition'
                    ? getExpeditionProgress(page.module)
                    : null
                const ModuleIcon =
                  page.kind === 'expedition' ? page.module.icon : undefined

                return (
                  <li
                    key={page.id ?? 'title-page'}
                    className="journal-page-list__item relative"
                  >
                    <button
                      type="button"
                      aria-current={index === activeIndex ? 'true' : undefined}
                      className="flex min-h-12 w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-surface/70 aria-current:bg-surface aria-current:font-semibold"
                      onClick={() => goToPage(page)}
                    >
                      {ModuleIcon ? (
                        <ModuleIcon className="size-8 shrink-0 text-pine" />
                      ) : (
                        <img src={logo} alt="" className="size-8 shrink-0" />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">
                          {page.kind === 'expedition' ? (
                            <>
                              {getExpeditionNumber(pages, page)}.{' '}
                              <ModuleTitle module={page.module} />
                            </>
                          ) : page.kind === 'alberta' ? (
                            t('alberta.title')
                          ) : page.kind === 'achievements' ? (
                            t('achievements.title')
                          ) : (
                            t('titlePage')
                          )}
                        </span>
                        <span className="block text-xs text-muted">
                          {progress ? (
                            <ExpeditionStatusText progress={progress} />
                          ) : page.kind === 'alberta' ? (
                            discoveryProgress
                          ) : page.kind === 'achievements' ? (
                            t('achievements.about')
                          ) : (
                            t('aboutNav')
                          )}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <button
          type="button"
          className="button-secondary w-12 shrink-0 px-0"
          aria-label={t('next')}
          disabled={pages.length < 2}
          onClick={() => goByOffset(1)}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
