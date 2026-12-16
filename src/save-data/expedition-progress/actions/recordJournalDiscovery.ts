/**
  File: recordJournalDiscovery.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Persist a journal discovery and complete entries whose required finds are all recorded.

  Usage:
  - Called when an image hotspot or flashlight-search area is discovered.

  Notes:
  - Only discoveries listed as required by a journal entry complete its checkpoint.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import { getJournalDiscoveries } from '@/modules/utils/getJournalDiscoveries'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from './types'
import { completeUnlockedJournalCheckpoints } from './completeUnlockedJournalCheckpoints'

export function recordJournalDiscovery(
  moduleId: string,
  discoveryId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): void {
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module) {
    console.warn(`Unknown journal module "${moduleId}".`)
    return
  }

  const isConfigured = Object.values(module.journalEntries).some((entry) =>
    getJournalDiscoveries(entry.media).some(
      (discovery) => discovery.id === discoveryId,
    ),
  )

  if (!isConfigured) {
    console.warn(
      `Unknown journal discovery "${discoveryId}" for module "${moduleId}".`,
    )
    return
  }

  const record = current[moduleId]
  if (record?.journalDiscoveries[discoveryId]) return

  const now = new Date().toISOString()
  const journalDiscoveries = {
    ...record?.journalDiscoveries,
    [discoveryId]: now,
  }
  const candidate = {
    ...current,
    [moduleId]: {
      startedAt: record?.startedAt ?? now,
      unlockedCheckpoints: record?.unlockedCheckpoints ?? {},
      checkpoints: record?.checkpoints ?? {},
      journalDiscoveries,
      journalEntrySteps: record?.journalEntrySteps ?? {},
    },
  }
  const { progress: next, newlyCompletedCheckpointIds } =
    completeUnlockedJournalCheckpoints(module, current, candidate, now)
  commitProgress(next)

  if (newlyCompletedCheckpointIds.length > 0) {
    notifyChange(module, 'updated', next)
  }
}
