/**
  File: entryRequirements.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Derive journal entry state from the checkpoints saved in an expedition record.

  Usage:
  - Progress actions and queries call these instead of storing entry completion.

  Notes:
  - Only required checkpoints complete an entry; optional discoveries never do.
  - An entry with no required checkpoints can never complete.
 */

// Application code
import type { JournalEntryDefinition, LearningModule } from '@/modules/types'
import type { ExpeditionRecord } from '../types'

// An entry is complete once every one of its required checkpoints is saved.
export function isEntryDefinitionComplete(
  entry: JournalEntryDefinition,
  record: ExpeditionRecord | undefined,
): boolean {
  return (
    entry.requiredCheckpoints.length > 0 &&
    entry.requiredCheckpoints.every((id) => Boolean(record?.checkpoints[id]))
  )
}

// An entry is visible once it is explicitly unlocked or any required checkpoint is saved.
export function isEntryDefinitionUnlocked(
  entryId: string,
  entry: JournalEntryDefinition,
  record: ExpeditionRecord | undefined,
): boolean {
  return (
    Boolean(record?.unlockedEntries[entryId]) ||
    entry.requiredCheckpoints.some((id) => Boolean(record?.checkpoints[id]))
  )
}

// List the module's complete entry ids in configured order.
export function getCompletedEntryIds(
  module: LearningModule,
  record: ExpeditionRecord | undefined,
): string[] {
  return Object.entries(module.journalEntries)
    .filter(([, entry]) => isEntryDefinitionComplete(entry, record))
    .map(([entryId]) => entryId)
}
