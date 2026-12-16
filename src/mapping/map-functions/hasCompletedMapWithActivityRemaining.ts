/**
  File: hasCompletedMapWithActivityRemaining.ts | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Derive map completion separately from remaining expedition activity work.

  Usage:
  - Used by the map's return-to-activity reminder.

  Notes:
  - Includes POI selection, completion requirements, and media interactions.
 */

// Application code
import type { LearningModule } from '@/modules/types'

export function hasCompletedMapWithActivityRemaining(
  module: LearningModule,
  reachedCheckpoints: readonly string[],
): boolean {
  if (!module.map || !module.activityPage) return false

  const mapCheckpoints = new Set(
    module.map.pois.flatMap((poi) => [
      ...(poi.poiSelectedCheckpointId ? [poi.poiSelectedCheckpointId] : []),
      ...(poi.additionalCompletionCheckpoints ?? []),
      ...Object.values(poi.infoCheckpoints ?? {}),
    ]),
  )
  const completed = new Set(reachedCheckpoints)
  const requiredCheckpoints = Object.values(module.journalEntries).flatMap(
    (entry) => entry.requiredCheckpoints,
  )
  return (
    mapCheckpoints.size > 0 &&
    [...mapCheckpoints].every((id) => completed.has(id)) &&
    requiredCheckpoints.some(
      (id) => !mapCheckpoints.has(id) && !completed.has(id),
    )
  )
}
