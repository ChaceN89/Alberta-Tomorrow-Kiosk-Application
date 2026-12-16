/**
  File: useCheckpointLabels.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Turn checkpoint ids into readable names using the module's journal copy.

  Usage:
  - Locked destinations list the checkpoints a learner still needs by name.

  Notes:
  - A required step's own title wins; otherwise the journal entry that requires it is named.
  - Unknown ids fall back to the id itself so a missing translation is still visible.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { LearningModule } from '@/modules/types'
import type { LocalizedJournalEntry } from '@/journal/expedition-entry/entries/types'

export function useCheckpointLabels(module: LearningModule) {
  const { i18n } = useTranslation()
  const copy = i18n.t('journal.entries', {
    ns: module.translationNamespace,
    returnObjects: true,
    defaultValue: [],
  }) as unknown
  const localized = Array.isArray(copy) ? (copy as LocalizedJournalEntry[]) : []

  return (checkpointId: string): string => {
    for (const entry of localized) {
      const step = entry.steps?.find(
        (candidate) => candidate.id === checkpointId,
      )
      if (step) return step.title
    }

    const entryId = Object.entries(module.journalEntries).find(([, entry]) =>
      entry.requiredCheckpoints.includes(checkpointId),
    )?.[0]

    return (
      localized.find((entry) => entry.id === entryId)?.title ?? checkpointId
    )
  }
}
