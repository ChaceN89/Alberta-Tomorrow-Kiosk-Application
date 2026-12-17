/**
  File: mapSettingsData.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Build, clean, and update saved map settings as plain data.

  Usage:
  - Used by the repository to read storage and by the provider to apply changes.

  Notes:
  - Cleaning keeps only known keys with the right types, so old or hand-edited storage never
    breaks the map and newer settings simply start from their defaults.
 */

// Application code
import type {
  MapSettingsContent,
  MapSettingsData,
  SavedAreaSettings,
  SavedGlobalMapSettings,
  SavedLayerState,
} from './types'

export const EMPTY_CONTENT: MapSettingsContent = { global: {}, maps: {} }

export const createDefaultMapSettings = (): MapSettingsData => ({
  isSavingEnabled: true,
  ...EMPTY_CONTENT,
})

type UnknownRecord = Record<string, unknown>

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

// Function: Copy the listed keys of a record that hold the expected type.
function pickTyped<T extends object>(
  value: unknown,
  types: Partial<Record<keyof T, 'boolean' | 'string' | 'number'>>,
): T {
  if (!isRecord(value)) return {} as T
  const picked: UnknownRecord = {}
  for (const [key, type] of Object.entries(types)) {
    const item = value[key]
    if (typeof item === type && (type !== 'number' || Number.isFinite(item))) {
      picked[key] = item
    }
  }
  return picked as T
}

function cleanArea(value: unknown): SavedAreaSettings {
  const area = pickTyped<SavedAreaSettings>(value, {
    defaultPoisVisible: 'boolean',
    moduleEntriesVisible: 'boolean',
    modulePoisVisible: 'boolean',
    hotspotsVisible: 'boolean',
    objectsVisible: 'boolean',
  })

  const rawLayers = isRecord(value) ? value.layers : undefined
  if (isRecord(rawLayers)) {
    area.layers = Object.fromEntries(
      Object.entries(rawLayers).map(([id, state]) => [
        id,
        pickTyped<SavedLayerState>(state, {
          visible: 'boolean',
          color: 'string',
        }),
      ]),
    )
  }
  return area
}

// Function: Clean untrusted parsed storage into saved map settings.
export function cleanMapSettings(value: unknown): MapSettingsData {
  const data = createDefaultMapSettings()
  if (!isRecord(value)) return data

  if (value.isSavingEnabled === false) data.isSavingEnabled = false
  data.global = pickTyped<SavedGlobalMapSettings>(value.global, {
    basemapStyleId: 'string',
    isHillshadeEnabled: 'boolean',
    isAlbertaBoundaryEnabled: 'boolean',
    isAlbertaBoundaryWallEnabled: 'boolean',
    terrainExaggeration: 'number',
    poiClusterRadius: 'number',
  })

  if (isRecord(value.maps)) {
    for (const [mapKey, areas] of Object.entries(value.maps)) {
      if (!isRecord(areas)) continue
      data.maps[mapKey] = Object.fromEntries(
        Object.entries(areas).map(([areaId, area]) => [
          areaId,
          cleanArea(area),
        ]),
      )
    }
  }
  return data
}

export const getAreaSettings = (
  content: MapSettingsContent,
  mapKey: string,
  areaId: string,
): SavedAreaSettings => content.maps[mapKey]?.[areaId] ?? {}

// Function: Replace one study area's saved choices; an empty replacement removes them.
export function withAreaSettings(
  content: MapSettingsContent,
  mapKey: string,
  areaId: string,
  area: SavedAreaSettings | null,
): MapSettingsContent {
  const { [areaId]: _removed, ...otherAreas } = content.maps[mapKey] ?? {}
  void _removed
  const areas = area ? { ...otherAreas, [areaId]: area } : otherAreas
  return { ...content, maps: { ...content.maps, [mapKey]: areas } }
}

// Function: Merge a change into one study area's saved choices.
export function mergeAreaSettings(
  content: MapSettingsContent,
  mapKey: string,
  areaId: string,
  patch: Omit<SavedAreaSettings, 'layers'>,
): MapSettingsContent {
  const current = getAreaSettings(content, mapKey, areaId)
  return withAreaSettings(content, mapKey, areaId, { ...current, ...patch })
}

// Function: Merge a change into one layer's saved choices.
export function mergeLayerSettings(
  content: MapSettingsContent,
  mapKey: string,
  areaId: string,
  layerId: string,
  patch: SavedLayerState,
): MapSettingsContent {
  const current = getAreaSettings(content, mapKey, areaId)
  return withAreaSettings(content, mapKey, areaId, {
    ...current,
    layers: {
      ...current.layers,
      [layerId]: { ...current.layers?.[layerId], ...patch },
    },
  })
}
