/**
  File: startExpedition.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Create an empty expedition record for a module that has not started.

  Usage:
  - Called by the progress provider when a learner first engages with an expedition.

  Notes:
  - Existing records are left unchanged.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import { createExpeditionRecord } from '../createExpeditionRecord'
import type { CommitProgress, NotifyProgressChange } from './types'

// Start an expedition that has not already been recorded.
export function startExpedition(
  moduleId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): void {
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module || current[moduleId]) return

  const next = {
    ...current,
    [moduleId]: createExpeditionRecord(new Date().toISOString()),
  }
  commitProgress(next)
  notifyChange(module, 'started', next)
}
