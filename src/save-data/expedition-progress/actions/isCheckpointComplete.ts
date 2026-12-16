/**
  File: isCheckpointComplete.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Check whether a module checkpoint has been recorded.

  Usage:
  - Exposed through the expedition progress context.

  Notes:
  - Reads the persisted checkpoint map without changing it.
 */

// Application code
import type { ExpeditionProgressData } from '../types'
import { visibleModules } from '@/modules/registry'
import { areJournalEntryRequirementsMet } from './journalEntryRequirements'

// Check both the saved timestamp and any configured entry requirements.
export function isCheckpointComplete(
  progress: ExpeditionProgressData,
  moduleId: string,
  checkpointId: string,
): boolean {
  const record = progress[moduleId]
  if (!record?.checkpoints[checkpointId]) return false

  const module = visibleModules.find((entry) => entry.id === moduleId)
  const journalEntry = module?.journalEntries[checkpointId]
  if (!journalEntry) return true

  return areJournalEntryRequirementsMet(journalEntry, record)
}
