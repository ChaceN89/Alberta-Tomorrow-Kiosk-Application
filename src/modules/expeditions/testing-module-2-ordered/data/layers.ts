/**
  File: layers.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the ordered testing module's map layers for its two study areas.

  Usage:
  - Used by the prairie and northern study areas.

  Notes:
  - Prairie has the Swift Fox range; the north has a pipeline sample and the shared natural regions.
  - Copy lives in module.testingOrdered.json under layers.
 */

// Application code
import { naturalRegionLayers } from '@/mapping/layers/sharedNaturalRegionLayers'
import type { MapLayerDefinition } from '@/mapping/layers/types'

// Assets
import swiftFoxRangeUrl from '@/assets/map-layers/testing/swift-fox-range.geojson?url'
import pipelinesUrl from '@/assets/map-layers/pipelines/north-peace.geojson?url'

export const orderedPrairieLayers = [
  {
    id: 'ordered-swift-fox-range',
    titleKey: 'layers.swiftFoxRange',
    kind: 'polygon',
    dataUrl: swiftFoxRangeUrl,
    color: '#f59e0b',
    defaultVisible: true,
  },
] as const satisfies readonly MapLayerDefinition[]

export const orderedNorthLayers = [
  {
    id: 'ordered-pipelines',
    titleKey: 'layers.pipelines',
    kind: 'line',
    dataUrl: pipelinesUrl,
    color: '#dc2626',
    defaultVisible: true,
  },
  ...naturalRegionLayers,
] as const satisfies readonly MapLayerDefinition[]
