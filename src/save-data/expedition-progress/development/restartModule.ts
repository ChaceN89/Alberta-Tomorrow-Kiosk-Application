/**
  File: restartModule.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Clear one module's saved checkpoints and notify progress listeners.

  Usage:
  - Exposed through the expedition progress context for developer tools.

  Notes:
  - Do not use this development action in learner-facing flows.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from '../actions/types'
import { createExpeditionRecord } from '../createExpeditionRecord'

export function restartModule(
  moduleId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): boolean {
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module) {
    console.warn(`Unknown journal module "${moduleId}".`)
    return false
  }

  if (Object.keys(module.journalEntries).length === 0) return false

  const next = {
    ...current,
    [moduleId]: createExpeditionRecord(new Date().toISOString()),
  }
  commitProgress(next)
  notifyChange(module, 'updated', next)
  return true
}
