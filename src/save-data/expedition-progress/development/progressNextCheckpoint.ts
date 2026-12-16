/**
  File: progressNextCheckpoint.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Complete the next unfinished journal entry for a module.

  Usage:
  - Exposed through the expedition progress context for developer tools.

  Notes:
  - Each required checkpoint is reached through the learner-facing action, so events fire normally.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import { getNextIncompleteEntry } from './entryCheckpoints'

export function progressNextCheckpoint(
  moduleId: string,
  current: ExpeditionProgressData,
  reachCheckpoint: (moduleId: string, checkpointId: string) => void,
): boolean {
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module) {
    console.warn(`Unknown journal module "${moduleId}".`)
    return false
  }

  const entry = getNextIncompleteEntry(module, current[moduleId])

  if (!entry) return false

  for (const checkpointId of entry.requiredCheckpoints) {
    reachCheckpoint(moduleId, checkpointId)
  }

  return true
}
