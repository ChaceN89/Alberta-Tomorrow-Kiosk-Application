/**
  File: hotspotProgress.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Work out which checkpoints must be reached before a map hotspot counts as found.

  Usage:
  - Call getInnerCheckpointIds after an inner hotspot or target is seen.

  Notes:
  - Tooltips and media that count when opened have no inner checkpoints.
 */

// Application code
import type { HotspotMedia, MapHotspotAction } from './types'

// Function: Hotspots inside a piece of media.
const getInnerHotspots = (media: HotspotMedia) =>
  media.type === 'image' ? media.hotspots : (media.content.hotspots ?? [])

// Function: Checkpoints of every inner hotspot or target that must be seen to find this hotspot.
export function getInnerCheckpointIds(action: MapHotspotAction): string[] {
  if (action.type === 'tooltip') return []
  if (action.type === 'media' && action.foundWhen === 'opened') return []

  return getInnerHotspots(action.media).flatMap((hotspot) =>
    hotspot.checkpointId ? [hotspot.checkpointId] : [],
  )
}
