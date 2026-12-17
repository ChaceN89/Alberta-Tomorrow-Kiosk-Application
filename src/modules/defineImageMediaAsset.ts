/**
  File: defineImageMediaAsset.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Build an image media asset with an empty hotspot list when none is provided.

  Usage:
  - Use for module and base-map ImageMediaAssetDefinition objects.

  Notes:
  - The const generic preserves literal translation keys for useTranslation.
 */

// Application code
import type { ImageMediaAssetDefinition } from './types'
import type { ImageViewerHotspot } from '@/module-tools/media-viewer/provider/types'

type ImageMediaAssetInput = Omit<ImageMediaAssetDefinition, 'hotspots'> & {
  hotspots?: readonly ImageViewerHotspot[]
}

export function defineImageMediaAsset<const T extends ImageMediaAssetInput>(
  asset: T,
): T & { hotspots: readonly ImageViewerHotspot[] } {
  return {
    ...asset,
    hotspots: asset.hotspots ?? [],
  }
}
