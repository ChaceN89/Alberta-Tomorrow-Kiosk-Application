/**
  File: baseMapLayers.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the layers shown on the base map: municipal boundaries and Alberta's natural regions.

  Usage:
  - Used by the base "Alberta" study area.

  Notes:
  - Data is from Altalis (Government of Alberta), simplified into GeoJSON; credited on the acknowledgements page.
  - All layers start hidden; more base layers can be added here later.
  - Copy lives in mapping.json under baseLayers.
 */

// Application code
import { indigenousLandsGroup, municipalitiesGroup } from './layerGroups'
import { naturalRegionLayers } from './sharedNaturalRegionLayers'
import type { MapLayerDefinition } from './types'

// Assets
import citiesUrl from '@/assets/map-layers/municipal/cities.geojson?url'
import townsUrl from '@/assets/map-layers/municipal/towns.geojson?url'
import villagesUrl from '@/assets/map-layers/municipal/villages.geojson?url'
import countiesUrl from '@/assets/map-layers/municipal/counties.geojson?url'
import reservesUrl from '@/assets/map-layers/municipal/reserves.geojson?url'

export const baseMapLayers = [
  {
    id: 'base-counties',
    group: municipalitiesGroup,
    titleKey: 'baseLayers.counties',
    inspectLabelKey: 'layerInspect.municipalDistrict',
    kind: 'polygon',
    dataUrl: countiesUrl,
    color: '#2563eb',
  },
  {
    id: 'base-reserves',
    group: indigenousLandsGroup,
    titleKey: 'baseLayers.reserves',
    inspectLabelKey: 'layerInspect.indigenousLand',
    kind: 'polygon',
    dataUrl: reservesUrl,
    color: '#db2777',
  },
  {
    id: 'base-cities',
    group: municipalitiesGroup,
    titleKey: 'baseLayers.cities',
    inspectLabelKey: 'layerInspect.city',
    kind: 'polygon',
    dataUrl: citiesUrl,
    color: '#7c3aed',
  },
  {
    id: 'base-towns',
    group: municipalitiesGroup,
    titleKey: 'baseLayers.towns',
    inspectLabelKey: 'layerInspect.town',
    kind: 'polygon',
    dataUrl: townsUrl,
    color: '#f97316',
  },
  {
    id: 'base-villages',
    group: municipalitiesGroup,
    titleKey: 'baseLayers.villages',
    inspectLabelKey: 'layerInspect.village',
    kind: 'polygon',
    dataUrl: villagesUrl,
    color: '#eab308',
  },
  ...naturalRegionLayers,
] as const satisfies readonly MapLayerDefinition[]
