/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the map choices a player can save: global map settings and each study area's layers.

  Usage:
  - Imported by the map settings store, the map, and the profile page.

  Notes:
  - Only choices the player made are stored. Anything missing falls back to the current default,
    so settings added later need no migration.
  - Module-owned things, such as launching the plane or an area's start view, are never saved.
 */
export type SavedLayerState = {
  visible?: boolean
  color?: string
}

// Choices for one study area. Layer ids are those of the area's layers.
export type SavedAreaSettings = {
  layers?: Record<string, SavedLayerState>
  defaultPoisVisible?: boolean // Base map places.
  moduleEntriesVisible?: boolean // Base map expedition starting points.
  modulePoisVisible?: boolean // The module's own points of interest.
  hotspotsVisible?: boolean
  objectsVisible?: boolean
}

// The Map global settings, shared by every map.
export type SavedGlobalMapSettings = {
  basemapStyleId?: string
  isHillshadeEnabled?: boolean
  isAlbertaBoundaryEnabled?: boolean
  isAlbertaBoundaryWallEnabled?: boolean
  terrainExaggeration?: number
  poiClusterRadius?: number
}

// Saved choices: maps are keyed by module id ("base" for the base map), then by study area id.
export type MapSettingsContent = {
  global: SavedGlobalMapSettings
  maps: Record<string, Record<string, SavedAreaSettings>>
}

export type MapSettingsData = MapSettingsContent & {
  isSavingEnabled: boolean // When off, nothing is read from or written to storage.
}
