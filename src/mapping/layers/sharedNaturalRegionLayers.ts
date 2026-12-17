/**
  File: sharedNaturalRegionLayers.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define Alberta's six natural regions as layers shared by the base map and any module.

  Usage:
  - Spread naturalRegionLayers into a study area's layers.

  Notes:
  - Titles live in the mapping namespace, so they translate the same everywhere.
  - Each map saves its own choices for these layers, so one map's colours never change another's.
  - All start hidden; an area can show some by default by overriding defaultVisible.
 */

// Application code
import { naturalRegionsGroup } from './layerGroups'
import type { MapLayerDefinition } from './types'

// Assets
import borealUrl from '@/assets/map-layers/natural-regions/boreal.geojson?url'
import shieldUrl from '@/assets/map-layers/natural-regions/canadian-shield.geojson?url'
import foothillsUrl from '@/assets/map-layers/natural-regions/foothills.geojson?url'
import grasslandUrl from '@/assets/map-layers/natural-regions/grassland.geojson?url'
import parklandUrl from '@/assets/map-layers/natural-regions/parkland.geojson?url'
import mountainUrl from '@/assets/map-layers/natural-regions/rocky-mountain.geojson?url'

export const naturalRegionLayers = [
  {
    id: 'natural-region-boreal',
    titleKey: 'naturalRegions.boreal',
    titleNamespace: 'mapping',
    inspectLabelKey: 'layerInspect.naturalRegion',
    group: naturalRegionsGroup,
    kind: 'polygon',
    dataUrl: borealUrl,
    color: '#166534',
  },
  {
    id: 'natural-region-shield',
    titleKey: 'naturalRegions.shield',
    titleNamespace: 'mapping',
    inspectLabelKey: 'layerInspect.naturalRegion',
    group: naturalRegionsGroup,
    kind: 'polygon',
    dataUrl: shieldUrl,
    color: '#64748b',
  },
  {
    id: 'natural-region-foothills',
    titleKey: 'naturalRegions.foothills',
    titleNamespace: 'mapping',
    inspectLabelKey: 'layerInspect.naturalRegion',
    group: naturalRegionsGroup,
    kind: 'polygon',
    dataUrl: foothillsUrl,
    color: '#92400e',
  },
  {
    id: 'natural-region-grassland',
    titleKey: 'naturalRegions.grassland',
    titleNamespace: 'mapping',
    inspectLabelKey: 'layerInspect.naturalRegion',
    group: naturalRegionsGroup,
    kind: 'polygon',
    dataUrl: grasslandUrl,
    color: '#c2b280',
  },
  {
    id: 'natural-region-parkland',
    titleKey: 'naturalRegions.parkland',
    titleNamespace: 'mapping',
    inspectLabelKey: 'layerInspect.naturalRegion',
    group: naturalRegionsGroup,
    kind: 'polygon',
    dataUrl: parklandUrl,
    color: '#65a30d',
  },
  {
    id: 'natural-region-mountain',
    titleKey: 'naturalRegions.mountain',
    titleNamespace: 'mapping',
    inspectLabelKey: 'layerInspect.naturalRegion',
    group: naturalRegionsGroup,
    kind: 'polygon',
    dataUrl: mountainUrl,
    color: '#0891b2',
  },
] as const satisfies readonly MapLayerDefinition[]
