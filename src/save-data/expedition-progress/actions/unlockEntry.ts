/**
  File: unlockEntry.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Reveal a journal entry before any of its checkpoints are reached.

  Usage:
  - Called when a learner begins an activity whose entry should appear as in progress.

  Notes:
  - Unknown modules or entries are reported and not saved.
  - Entries that are already unlocked or complete are left unchanged.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import { createExpeditionRecord } from '../createExpeditionRecord'
import type { CommitProgress, NotifyProgressChange } from './types'
import { isEntryDefinitionUnlocked } from './entryRequirements'

export function unlockEntry(
  moduleId: string,
  entryId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): void {
  const module = visibleModules.find((entry) => entry.id === moduleId)
  const entry = module?.journalEntries[entryId]

  if (!module || !entry) {
    console.warn(`Unknown journal entry "${entryId}" for module "${moduleId}".`)
    return
  }

  const record = current[moduleId]
  if (isEntryDefinitionUnlocked(entryId, entry, record)) return

  const now = new Date().toISOString()
  const next = {
    ...current,
    [moduleId]: createExpeditionRecord(record?.startedAt ?? now, {
      ...record,
      unlockedEntries: { ...record?.unlockedEntries, [entryId]: now },
    }),
  }
  commitProgress(next)
  notifyChange(module, record ? 'updated' : 'started', next)
}
