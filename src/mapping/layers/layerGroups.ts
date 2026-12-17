/**
  File: layerGroups.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the shared groups that organise layers into dropdowns in the layers panel.

  Usage:
  - Set a layer's group to one of these; layers without a group are listed on their own.

  Notes:
  - Titles live in the mapping namespace so groups read the same on the base map and in modules.
  - Add a new group here when a new kind of data arrives.
 */

// Application code
import type { MapLayerGroup } from './types'

export const municipalitiesGroup = {
  id: 'municipalities',
  titleKey: 'layerGroups.municipalities',
  titleNamespace: 'mapping',
} as const satisfies MapLayerGroup

export const indigenousLandsGroup = {
  id: 'indigenous-lands',
  titleKey: 'layerGroups.indigenousLands',
  titleNamespace: 'mapping',
} as const satisfies MapLayerGroup

export const naturalRegionsGroup = {
  id: 'natural-regions',
  titleKey: 'layerGroups.naturalRegions',
  titleNamespace: 'mapping',
} as const satisfies MapLayerGroup
