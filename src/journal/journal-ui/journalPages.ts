/**
  File: journalPages.ts | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Nov 9, 2026

  Description:
  - Model title, Alberta discovery, achievements, and expedition pages without fake modules.

  Usage:
  - Shared by journal navigation, provider, and modal.

  Notes:
  - The Alberta and achievements page IDs are journal destinations only, never module IDs.
  - Page order is title, Alberta map, achievements, then expeditions; page turns follow this order.
 */

// Application code
import type { LearningModule } from '@/modules/types'

export const ALBERTA_JOURNAL_PAGE_ID = 'alberta-map'

export const ACHIEVEMENTS_JOURNAL_PAGE_ID = 'achievements'

export type JournalPage =
  | { kind: 'title'; id: null }
  | { kind: 'alberta'; id: typeof ALBERTA_JOURNAL_PAGE_ID }
  | { kind: 'achievements'; id: typeof ACHIEVEMENTS_JOURNAL_PAGE_ID }
  | { kind: 'expedition'; id: string; module: LearningModule }

// The 1-based position of an expedition page among the expedition pages only.
export function getExpeditionNumber(
  pages: readonly JournalPage[],
  page: JournalPage,
) {
  return (
    pages
      .filter((entry) => entry.kind === 'expedition')
      .findIndex((entry) => entry.id === page.id) + 1
  )
}
