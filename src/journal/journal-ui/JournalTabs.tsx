/**
  File: JournalTabs.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the coloured notebook tabs along the top edge: Journal, Map, Achievements, and one icon tab per expedition.

  Usage:
  - Rendered by JournalModal; the tabs stay put while pages turn.

  Notes:
  - Journal opens the title page; Map opens the Alberta map page of base-map places.
  - Achievements opens the achievements page.
  - Each started expedition gets a tab showing its icon; its title is the accessible name and the tooltip.
  - Tabs fill the front row until the width runs out, then spill into rows behind it, each peeking out above the last.
  - The row holding the open tab always comes to the front, like pulling a divider forward.
  - A close button sits at the far end of the tab row.
 */

// React
import { Fragment } from 'react'
import type { ComponentType, CSSProperties } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import { Tooltip } from '@/components/shared/Tooltip'
import {
  ACHIEVEMENTS_JOURNAL_PAGE_ID,
  ALBERTA_JOURNAL_PAGE_ID,
  type JournalPage,
} from './journalPages'

type JournalTabsProps = {
  pages: readonly JournalPage[]
  activePage: JournalPage
  expeditionRowSizes: number[] // Expedition tabs per row, front row first.
  onSelectPage: (pageId: string | null) => void
  onClose: () => void
}

type TabItem = {
  id: string
  kind: 'journal' | 'map' | 'achievements' | 'expedition'
  label: string
  isActive: boolean
  Icon?: ComponentType<{ className?: string }>
  onClick: () => void
}

// Split tabs into the front row followed by the rows behind it.
function splitIntoRows(tabs: readonly TabItem[], expeditionRowSizes: number[]) {
  const textTabCount = tabs.filter((tab) => tab.kind !== 'expedition').length
  const rows: TabItem[][] = []
  let start = 0

  expeditionRowSizes.forEach((size, index) => {
    const end = start + size + (index === 0 ? textTabCount : 0)

    rows.push(tabs.slice(start, end))
    start = end
  })

  return rows
}

export function JournalTabs({
  pages,
  activePage,
  expeditionRowSizes,
  onSelectPage,
  onClose,
}: JournalTabsProps) {
  const { t, i18n } = useTranslation('journal')

  const tabs: TabItem[] = [
    {
      id: 'journal',
      kind: 'journal',
      label: t('tabs.journal'),
      isActive: activePage.kind === 'title',
      onClick: () => onSelectPage(null),
    },
    {
      id: 'map',
      kind: 'map',
      label: t('tabs.map'),
      isActive: activePage.kind === 'alberta',
      onClick: () => onSelectPage(ALBERTA_JOURNAL_PAGE_ID),
    },
    {
      id: 'achievements',
      kind: 'achievements',
      label: t('tabs.achievements'),
      isActive: activePage.kind === 'achievements',
      onClick: () => onSelectPage(ACHIEVEMENTS_JOURNAL_PAGE_ID),
    },
    ...pages.flatMap((page): TabItem[] =>
      page.kind === 'expedition'
        ? [
            {
              id: page.id,
              kind: 'expedition',
              label: i18n.t(page.module.titleKey, {
                ns: page.module.translationNamespace,
              }),
              isActive: page.id === activePage.id,
              Icon: page.module.icon,
              onClick: () => onSelectPage(page.id),
            },
          ]
        : [],
    ),
  ]

  // The row with the open tab comes forward; the others keep their order behind it.
  const rows = splitIntoRows(tabs, expeditionRowSizes)
  const activeRowIndex = Math.max(
    0,
    rows.findIndex((row) => row.some((tab) => tab.isActive)),
  )
  const orderedRows = [
    rows[activeRowIndex],
    ...rows.filter((_, index) => index !== activeRowIndex),
  ]

  return (
    <div className="journal-tabs">
      <nav aria-label={t('tabs.label')}>
        {orderedRows.map((row, rowIndex) => (
          <div
            key={row[0].id}
            className="journal-tabs__row"
            style={{ '--journal-tab-row': rowIndex } as CSSProperties}
          >
            {row.map((tab) => {
              const button = (
                <button
                  type="button"
                  aria-current={tab.isActive ? 'page' : undefined}
                  aria-label={tab.kind === 'expedition' ? tab.label : undefined}
                  className={`journal-tab journal-tab--${tab.kind}`}
                  onClick={tab.onClick}
                >
                  {tab.Icon ? (
                    <tab.Icon className="journal-tab__icon" />
                  ) : (
                    tab.label
                  )}
                </button>
              )

              // Icon tabs have no visible name, so a tooltip shows the expedition's title.
              return tab.kind === 'expedition' ? (
                <Tooltip key={tab.id} text={tab.label}>
                  {button}
                </Tooltip>
              ) : (
                <Fragment key={tab.id}>{button}</Fragment>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="journal-tabs__close">
        <CloseButton label={t('close')} onClick={onClose} />
      </div>
    </div>
  )
}
