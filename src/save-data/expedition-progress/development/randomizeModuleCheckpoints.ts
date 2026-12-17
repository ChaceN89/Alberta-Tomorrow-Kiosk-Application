/**
  File: randomizeModuleCheckpoints.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Randomly complete or clear journal entries while ensuring the result changes.

  Usage:
  - Exposed through the expedition progress context for developer tools.

  Notes:
  - Optional discoveries and explicitly unlocked entries are preserved.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from '../actions/types'
import { isEntryDefinitionComplete } from '../actions/entryRequirements'
import { createExpeditionRecord } from '../createExpeditionRecord'

export function randomizeModuleCheckpoints(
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

  const entries = Object.values(module.journalEntries)
  if (entries.length === 0) return false

  const record = current[moduleId]
  const timestamp = new Date().toISOString()
  const shouldComplete = entries.map(() => Math.random() < 0.5)
  const isUnchanged = entries.every(
    (entry, index) =>
      shouldComplete[index] === isEntryDefinitionComplete(entry, record),
  )

  // Flip one entry so repeated randomizing never leaves progress unchanged.
  if (isUnchanged) {
    const index = Math.floor(Math.random() * entries.length)
    shouldComplete[index] = !shouldComplete[index]
  }

  const checkpoints = { ...record?.checkpoints }
  entries.forEach((entry, index) => {
    for (const id of entry.requiredCheckpoints) {
      if (shouldComplete[index]) {
        checkpoints[id] ??= timestamp
      } else {
        delete checkpoints[id]
      }
    }
  })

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
