/**
  File: layers.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the ordered testing module's map layers for its two study areas.

  Usage:
  - Used by the prairie and northern study areas.

  Notes:
  - Prairie has the Swift Fox range; the north has Alberta's natural regions and a pipeline sample.
  - Copy lives in module.testingOrdered.json under layers.
 */

// Application code
import type { MapLayerDefinition } from '@/mapping/layers/types'

// Assets
import swiftFoxRangeUrl from '@/assets/map-layers/testing/swift-fox-range.geojson?url'
import pipelinesUrl from '@/assets/map-layers/pipelines/north-peace.geojson?url'
import borealUrl from '@/assets/map-layers/natural-regions/boreal.geojson?url'
import shieldUrl from '@/assets/map-layers/natural-regions/canadian-shield.geojson?url'
import foothillsUrl from '@/assets/map-layers/natural-regions/foothills.geojson?url'
import grasslandUrl from '@/assets/map-layers/natural-regions/grassland.geojson?url'
import parklandUrl from '@/assets/map-layers/natural-regions/parkland.geojson?url'
import mountainUrl from '@/assets/map-layers/natural-regions/rocky-mountain.geojson?url'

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
  {
    id: 'ordered-region-boreal',
    titleKey: 'layers.regions.boreal',
    kind: 'polygon',
    dataUrl: borealUrl,
    color: '#15803d',
  },
  {
    id: 'ordered-region-shield',
    titleKey: 'layers.regions.shield',
    kind: 'polygon',
    dataUrl: shieldUrl,
    color: '#64748b',
  },
  {
    id: 'ordered-region-foothills',
    titleKey: 'layers.regions.foothills',
    kind: 'polygon',
    dataUrl: foothillsUrl,
    color: '#a16207',
  },
  {
    id: 'ordered-region-grassland',
    titleKey: 'layers.regions.grassland',
    kind: 'polygon',
    dataUrl: grasslandUrl,
    color: '#ca8a04',
  },
  {
    id: 'ordered-region-parkland',
    titleKey: 'layers.regions.parkland',
    kind: 'polygon',
    dataUrl: parklandUrl,
    color: '#65a30d',
  },
  {
    id: 'ordered-region-mountain',
    titleKey: 'layers.regions.mountain',
    kind: 'polygon',
    dataUrl: mountainUrl,
    color: '#7c3aed',
  },
] as const satisfies readonly MapLayerDefinition[]
