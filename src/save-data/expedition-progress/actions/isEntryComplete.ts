/**
  File: isEntryComplete.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Check whether a module's journal entry has all of its required checkpoints.

  Usage:
  - Called by the progress provider for journal and map consumers.

  Notes:
  - Unknown modules and entries report false.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import { isEntryDefinitionComplete } from './entryRequirements'

export function isEntryComplete(
  progress: ExpeditionProgressData,
  moduleId: string,
  entryId: string,
): boolean {
  const entry = visibleModules.find((module) => module.id === moduleId)
    ?.journalEntries[entryId]

  return entry ? isEntryDefinitionComplete(entry, progress[moduleId]) : false
}
