/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define a map hotspot: a small discovery placed on the map that a learner opens to find.

  Usage:
  - Study areas list their hotspots; MapHotspotLayer renders them.

  Notes:
  - Keys are translated in the module's namespace.
  - A hotspot is found when its own checkpoint is reached; the action decides when that happens.
  - These are separate from media viewer hotspots, which sit inside an image, note, or model.
 */

// Application code
import type {
  ImageMediaAssetDefinition,
  MessageMediaAssetDefinition,
  ModelMediaAssetDefinition,
} from '@/modules/types'

export type HotspotMedia =
  | ImageMediaAssetDefinition
  | MessageMediaAssetDefinition
  | ModelMediaAssetDefinition

export type MapHotspotAction =
  // A small tooltip with the title and a description; found when opened.
  | { type: 'tooltip'; descriptionKey: string }
  // Opens the media viewer straight away. Found when the viewer opens, or when every
  // inner viewer hotspot has been seen.
  | { type: 'media'; media: HotspotMedia; foundWhen: 'opened' | 'allInnerSeen' }
  // Opens the flashlight game; found when every target has been found.
  | {
      type: 'flashlight'
      media: ImageMediaAssetDefinition
      instructionsKey: string
      targetLabels: Readonly<Record<string, string>> // Target checkpoint id to label key.
    }

export type MapHotspotDefinition = {
  id: string
  coordinates: [number, number]
  titleKey: string
  checkpointId: string
  action: MapHotspotAction
}
