/**
  File: progressAllNextCheckpoints.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Complete one next unfinished journal entry for each visible expedition.

  Usage:
  - Exposed through the expedition progress context for developer tools.

  Notes:
  - Do not use this development action in learner-facing flows.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress } from '../actions/types'
import { createExpeditionRecord } from '../createExpeditionRecord'
import { getNextIncompleteEntry, withCheckpoints } from './entryCheckpoints'

// Reach the required checkpoints of one next entry for each visible expedition.
export function progressAllNextCheckpoints(
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
): number {
  const next: ExpeditionProgressData = { ...current }
  const timestamp = new Date().toISOString()
  let progressed = 0

  for (const module of visibleModules) {
    const record = current[module.id]
    const entry = getNextIncompleteEntry(module, record)

    if (!entry) continue

    next[module.id] = createExpeditionRecord(record?.startedAt ?? timestamp, {
      ...record,
      checkpoints: withCheckpoints(
        record?.checkpoints ?? {},
        entry.requiredCheckpoints,
        timestamp,
      ),
    })
    progressed += 1
  }

  if (progressed > 0) commitProgress(next)
  return progressed
}
