/**
  File: getJournalDiscoveries.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Collect the checkpoints attached to a journal entry's media hotspots.

  Usage:
  - Used to validate hotspot checkpoints and render found details in journal entries.

  Notes:
  - Hotspots are opt-in through checkpointId.
  - A hotspot checkpoint is an optional discovery unless the entry lists it in requiredCheckpoints.
 */

// Application code
import type { MediaHotspotCopy } from '@/module-tools/media-viewer/provider/types'
import type {
  JournalDiscoveryDefinition,
  MediaAssetDefinition,
} from '@/modules/types'

export function getJournalDiscoveries(
  media: readonly MediaAssetDefinition[],
): JournalDiscoveryDefinition[] {
  const discoveries: JournalDiscoveryDefinition[] = []

  for (const asset of media) {
    let hotspots: readonly MediaHotspotCopy[]

    if (asset.type === 'image') {
      hotspots = asset.hotspots
    } else if (asset.type === 'message') {
      hotspots = asset.content.hotspots ?? []
    } else if (asset.type === 'model') {
      hotspots = asset.content.hotspots ?? []
    } else {
      continue
    }

    for (const hotspot of hotspots) {
      if (!hotspot.checkpointId) continue

      discoveries.push({
        id: hotspot.checkpointId,
        description: hotspot.description,
      })
    }
  }

  return discoveries
}
