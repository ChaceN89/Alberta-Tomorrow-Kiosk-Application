/**
  File: getJournalDiscoveries.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Collect optional journal discoveries from a journal entry's media hotspots.

  Usage:
  - Used to validate discoveries and render found details in journal entries.

  Notes:
  - Hotspots are opt-in through journalDiscoveryId.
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
      if (!hotspot.journalDiscoveryId) continue

      discoveries.push({
        id: hotspot.journalDiscoveryId,
        description: hotspot.description,
      })
    }
  }

  return discoveries
}
