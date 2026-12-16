/**
  File: recordJournalEntryStep.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Record a configured journal-entry step and complete its main checkpoint when all steps are done.

  Usage:
  - Called by activity and media-player callbacks for multi-step journal entries.

  Notes:
  - Entries without required steps continue to use completeCheckpoint directly.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from './types'
import { completeUnlockedJournalCheckpoints } from './completeUnlockedJournalCheckpoints'

export function recordJournalEntryStep(
  moduleId: string,
  stepId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): void {
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module) {
    console.warn(`Unknown journal module "${moduleId}".`)
    return
  }

  const matchingEntries = Object.entries(module.journalEntries).filter(
    ([, entry]) => entry.requiredSteps?.includes(stepId),
  )

  if (matchingEntries.length !== 1) {
    console.warn(
      `Journal entry step "${stepId}" is not uniquely configured for module "${moduleId}".`,
    )
    return
  }

  const [checkpointId] = matchingEntries[0]
  if (!module.checkpoints.includes(checkpointId)) {
    console.warn(
      `Journal entry step "${stepId}" belongs to an invalid checkpoint "${checkpointId}".`,
    )
    return
  }

  const record = current[moduleId]
  if (record?.journalEntrySteps[stepId]) return

  const now = new Date().toISOString()
  const journalEntrySteps = {
    ...record?.journalEntrySteps,
    [stepId]: now,
  }
  const unlockedCheckpoints = { ...record?.unlockedCheckpoints }
  unlockedCheckpoints[checkpointId] ??= now
  const candidate = {
    ...current,
    [moduleId]: {
      startedAt: record?.startedAt ?? now,
      unlockedCheckpoints,
      checkpoints: record?.checkpoints ?? {},
      journalDiscoveries: record?.journalDiscoveries ?? {},
      journalEntrySteps,
    },
  }
  const { progress: next, newlyCompletedCheckpointIds } =
    completeUnlockedJournalCheckpoints(module, current, candidate, now)
  commitProgress(next)

  if (newlyCompletedCheckpointIds.length > 0) {
    notifyChange(module, 'updated', next)
  }
}
