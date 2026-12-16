/**
  File: isJournalEntryStepComplete.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Check whether a configured journal-entry step has been recorded.

  Usage:
  - Used by activity controls and journal entries to render step progress.

  Notes:
  - Step completion is separate from main checkpoint completion.
 */

// Application code
import type { ExpeditionProgressData } from '../types'

export function isJournalEntryStepComplete(
  progress: ExpeditionProgressData,
  moduleId: string,
  stepId: string,
): boolean {
  return Boolean(progress[moduleId]?.journalEntrySteps[stepId])
}
