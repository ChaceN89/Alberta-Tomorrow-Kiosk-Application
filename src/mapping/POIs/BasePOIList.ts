/**
  File: BasePOIList.ts | Author: Chace Nielson
  Date Created: Nov 7, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Expose the configured base-map POIs, ID types, and lookup helpers.

  Usage:
  - Imported by the shared map and camera controls.

  Notes:
  - BasePOISettings owns the list; individual POIs own their content and presentation.
 */

// Application code
import { BASE_POI_LIST } from './BasePOISettings'

export { BASE_POI_LIST }
export type { BasePoiDefinition } from './BasePOISettings'

// Base POI ID type and helper functions
export type BasePoiId = (typeof BASE_POI_LIST)[number]['id']

// Check if a given string is a valid base POI ID
export function isBasePoiId(poiId: string): poiId is BasePoiId {
  return BASE_POI_LIST.some(({ id }) => id === poiId)
}

// Get the base POI definition for a given POI ID
export function getBasePoi(poiId: string) {
  const poi = BASE_POI_LIST.find(({ id }) => id === poiId)

  if (!poi) {
    throw new Error(`Unknown base point of interest "${poiId}"`)
  }

  return poi
}
