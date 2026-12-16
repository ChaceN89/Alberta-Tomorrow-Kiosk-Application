/**
  File: entryCheckpoints.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Share the entry and checkpoint lookups used by the developer progress tools.

  Usage:
  - Imported by the development actions that complete, advance, or randomize entries.

  Notes:
  - Developer tools only touch required checkpoints; optional discoveries stay as the learner left them.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import type { ExpeditionRecord } from '../types'
import { isEntryDefinitionComplete } from '../actions/entryRequirements'

// Add checkpoints to a map, keeping any timestamp that already exists.
export function withCheckpoints(
  checkpoints: Record<string, string>,
  ids: readonly string[],
  timestamp: string,
): Record<string, string> {
  const next = { ...checkpoints }

  for (const id of ids) next[id] ??= timestamp

  return next
}

// List the required checkpoint ids of every entry in the module without duplicates.
export function getAllRequiredCheckpointIds(module: LearningModule): string[] {
  return [
    ...new Set(
      Object.values(module.journalEntries).flatMap(
        (entry) => entry.requiredCheckpoints,
      ),
    ),
  ]
}

// Find the first entry, in configured order, that is not complete yet.
export function getNextIncompleteEntry(
  module: LearningModule,
  record: ExpeditionRecord | undefined,
) {
  return Object.values(module.journalEntries).find(
    (entry) => !isEntryDefinitionComplete(entry, record),
  )
}
