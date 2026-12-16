/**
  File: completeModule.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Complete every journal entry in a module and notify progress subscribers.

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
import {
  getAllRequiredCheckpointIds,
  withCheckpoints,
} from './entryCheckpoints'

// Reach every required checkpoint in one module and notify listeners.
export function completeModule(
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

  const ids = getAllRequiredCheckpointIds(module)
  if (ids.length === 0) return false

  const record = current[moduleId]
  const timestamp = new Date().toISOString()
  const checkpoints = withCheckpoints(record?.checkpoints ?? {}, ids, timestamp)

  if (record && ids.every((id) => record.checkpoints[id])) return false

  const next = {
    ...current,
    [moduleId]: createExpeditionRecord(record?.startedAt ?? timestamp, {
      ...record,
      checkpoints,
    }),
  }
  commitProgress(next)
  notifyChange(module, 'updated', next)
  return true
}
