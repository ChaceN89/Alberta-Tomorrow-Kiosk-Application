/**
  File: recordJournalDiscovery.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Persist an explicitly configured optional journal discovery.

  Usage:
  - Called when a learner hovers or selects a hotspot with a journalDiscoveryId.

  Notes:
  - Discoveries remain separate from the module's required checkpoint list.
 */
import { visibleModules } from '@/modules/registry'
import { getJournalDiscoveries } from '@/modules/utils/getJournalDiscoveries'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress } from './types'

export function recordJournalDiscovery(
  moduleId: string,
  discoveryId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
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
  commitProgress({
    ...current,
    [moduleId]: {
      startedAt: record?.startedAt ?? now,
      checkpoints: record?.checkpoints ?? {},
      journalDiscoveries: {
        ...record?.journalDiscoveries,
        [discoveryId]: now,
      },
    },
  })
}
