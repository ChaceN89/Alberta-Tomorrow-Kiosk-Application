/**
  File: JournalPageContent.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the body of one journal page: title, Alberta map, achievements, or an expedition.

  Usage:
  - JournalPageViewport renders it for the page being read; the turning sheets render copies.

  Notes:
  - Pure rendering of a page; it keeps no state of its own, so it is safe to render twice at once.
 */

// Application code
import { JournalTitlePage } from '@/journal/title-page/JournalTitlePage'
import { AlbertaMapEntry } from '../alberta-entry/AlbertaMapEntry'
import { ExpeditionEntry } from '../expedition-entry/ExpeditionEntry'
import { JournalAchievementsPage } from './JournalAchievementsPage'
import type { JournalPage } from './journalPages'

type JournalPageContentProps = {
  page: JournalPage
  entryCount: number
  onNavigate: () => void
}

export function JournalPageContent({
  page,
  entryCount,
  onNavigate,
}: JournalPageContentProps) {
  if (page.kind === 'expedition') {
    return <ExpeditionEntry module={page.module} onNavigate={onNavigate} />
  }

  if (page.kind === 'alberta') {
    return <AlbertaMapEntry onNavigate={onNavigate} />
  }

  if (page.kind === 'achievements') return <JournalAchievementsPage />

  return (
    <JournalTitlePage hasEntries={entryCount > 0} onNavigate={onNavigate} />
  )
}
