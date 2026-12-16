/**
  File: isEntryUnlocked.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Check whether a module's journal entry is visible in the journal.

  Usage:
  - Called by the progress provider so the journal can show recorded or locked entries.

  Notes:
  - An entry is unlocked by an explicit unlock or by reaching any required checkpoint.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import { isEntryDefinitionUnlocked } from './entryRequirements'

export function isEntryUnlocked(
  progress: ExpeditionProgressData,
  moduleId: string,
  entryId: string,
): boolean {
  const entry = visibleModules.find((module) => module.id === moduleId)
    ?.journalEntries[entryId]

  return entry
    ? isEntryDefinitionUnlocked(entryId, entry, progress[moduleId])
    : false
}
