/**
  File: startAllExpeditions.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Start every visible expedition that has no saved record.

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

export function startAllExpeditions(
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
): void {
  const next: ExpeditionProgressData = { ...current }
  const timestamp = new Date().toISOString()
  let hasChanges = false

  for (const module of visibleModules) {
    if (current[module.id]) continue

    next[module.id] = createExpeditionRecord(timestamp)
    hasChanges = true
  }

  if (hasChanges) commitProgress(next)
}
