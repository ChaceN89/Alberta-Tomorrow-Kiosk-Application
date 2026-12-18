/**
  File: media.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Provide POI-related image and message assets used as quiz hints.

  Usage:
  - Quiz questions import these checkpoint-rewarded hint payloads.

  Notes:
  - The assets are translated in module.testingThree.json.
 */

// Application code
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'
import type { MessageMediaAssetDefinition } from '@/modules/types'

// Assets
import tracksImageUrl from '@/assets/devAssets/images/fox-tracks.png'

export const openPoiImageHint = defineImageMediaAsset({
  type: 'image',
  src: tracksImageUrl,
  viewer: {
    title: 'media.poiOneHint.title',
    description: 'media.poiOneHint.description',
    alt: 'media.poiOneHint.alt',
  },
  hotspots: [],
})

export const openPoiMessageHint: MessageMediaAssetDefinition = {
  type: 'message',
  content: {
    title: 'media.poiTwoHint.title',
    subtitle: 'media.poiTwoHint.subtitle',
    blocks: [{ id: 'location', text: 'media.poiTwoHint.body' }],
  },
}
