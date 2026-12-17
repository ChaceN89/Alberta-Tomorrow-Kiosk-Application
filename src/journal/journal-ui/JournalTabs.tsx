/**
  File: JournalTabs.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the coloured notebook tabs along the top edge: Journal, Achievements, and Expeditions.

  Usage:
  - Rendered by JournalModal; the tabs stay put while pages turn.

  Notes:
  - Journal opens the title page and stays lit on the Alberta map page too.
  - Achievements opens the achievements page.
  - Expeditions opens the first expedition, then each press moves to the next and wraps to the first.
  - A close button sits at the far end of the tab row.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import { ACHIEVEMENTS_JOURNAL_PAGE_ID, type JournalPage } from './journalPages'

type JournalTabsProps = {
  pages: readonly JournalPage[]
  activePage: JournalPage
  onSelectPage: (pageId: string | null) => void
  onClose: () => void
}

export function JournalTabs({
  pages,
  activePage,
  onSelectPage,
  onClose,
}: JournalTabsProps) {
  const { t } = useTranslation('journal')
  const expeditions = pages.filter((page) => page.kind === 'expedition')
  const activeExpeditionIndex = expeditions.findIndex(
    (page) => page.id === activePage.id,
  )

  const goToNextExpedition = () => {
    const next = expeditions[(activeExpeditionIndex + 1) % expeditions.length]
    onSelectPage(next.id)
  }

  const tabs = [
    {
      id: 'journal',
      label: t('tabs.journal'),
      isActive: activePage.kind === 'title' || activePage.kind === 'alberta',
      isDisabled: false,
      onClick: () => onSelectPage(null),
    },
    {
      id: 'achievements',
      label: t('tabs.achievements'),
      isActive: activePage.kind === 'achievements',
      isDisabled: false,
      onClick: () => onSelectPage(ACHIEVEMENTS_JOURNAL_PAGE_ID),
    },
    {
      id: 'expeditions',
      label: t('tabs.expeditions'),
      isActive: activePage.kind === 'expedition',
      isDisabled: expeditions.length === 0,
      onClick: goToNextExpedition,
    },
  ]

  return (
    <div className="journal-tabs">
      <nav aria-label={t('tabs.label')} className="journal-tabs__list">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            disabled={tab.isDisabled}
            aria-current={tab.isActive ? 'page' : undefined}
            className={`journal-tab journal-tab--${tab.id}`}
            onClick={tab.onClick}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <div className="journal-tabs__close">
        <CloseButton label={t('close')} onClick={onClose} />
      </div>
    </div>
  )
}
