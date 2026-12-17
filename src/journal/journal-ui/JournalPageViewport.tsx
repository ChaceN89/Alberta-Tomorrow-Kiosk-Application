/**
  File: JournalPageViewport.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show one journal page on ruled paper in a scrolling area.

  Usage:
  - Rendered by JournalModal below the page switcher for the page being read.

  Notes:
  - The scrolling area is positioned absolutely so a turning sheet can cover the same space.
 */

// React
import type { RefObject } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { JournalPageContent } from './JournalPageContent'
import type { JournalPage } from './journalPages'

type JournalPageViewportProps = {
  page: JournalPage
  entryCount: number
  isStorageAvailable: boolean
  contentRef: RefObject<HTMLDivElement | null>
  onNavigate: () => void
}

export function JournalPageViewport({
  page,
  entryCount,
  isStorageAvailable,
  contentRef,
  onNavigate,
}: JournalPageViewportProps) {
  const { t } = useTranslation('journal')

  return (
    <div className="journal-page-viewport">
      <div
        ref={contentRef}
        className="journal-ruled journal-page-inset absolute inset-0 overflow-y-auto p-4 scrollbar-thin md:p-6"
      >
        <div className="journal-page">
          {!isStorageAvailable && (
            <p
              role="status"
              className="mb-4 rounded-xl border border-flag p-3 text-sm"
            >
              {t('storageUnavailable')}
            </p>
          )}
          <JournalPageContent
            key={String(page.id)}
            page={page}
            entryCount={entryCount}
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </div>
  )
}
