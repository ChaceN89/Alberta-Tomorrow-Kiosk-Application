/**
  File: isJournalDiscoveryComplete.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Check whether an optional journal discovery has been saved.

  Usage:
  - Used by journal entries to reveal discovered hotspot details.

  Notes:
  - This does not affect main checkpoint progress.
 */

// Application code
import type { ExpeditionProgressData } from '../types'

export function isJournalDiscoveryComplete(
  progress: ExpeditionProgressData,
  moduleId: string,
  discoveryId: string,
): boolean {
  return Boolean(progress[moduleId]?.journalDiscoveries[discoveryId])
}
