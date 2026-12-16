/**
  File: progressAllNextCheckpoints.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Record one next checkpoint for every visible expedition.

  Usage:
  - Exposed through the expedition progress context for developer tools.

  Notes:
  - None.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress } from '../actions/types'

// Record one next checkpoint for each visible expedition.
export function progressAllNextCheckpoints(
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
): number {
  const next: ExpeditionProgressData = { ...current }
  const timestamp = new Date().toISOString()
  let progressed = 0

  for (const module of visibleModules) {
    const record = current[module.id]
    const checkpointId = module.checkpoints.find(
      (id) => record?.checkpoints[id] === undefined,
    )

    if (!checkpointId) continue

    const journalEntrySteps = { ...record?.journalEntrySteps }
    for (const stepId of module.journalEntries[checkpointId]?.requiredSteps ??
      []) {
      journalEntrySteps[stepId] = timestamp
    }

    next[module.id] = {
      startedAt: record?.startedAt ?? timestamp,
      unlockedCheckpoints: record?.unlockedCheckpoints ?? {},
      checkpoints: { ...record?.checkpoints, [checkpointId]: timestamp },
      journalDiscoveries: record?.journalDiscoveries ?? {},
      journalEntrySteps,
    }
    progressed += 1
  }

  if (progressed > 0) commitProgress(next)
  return progressed
}
