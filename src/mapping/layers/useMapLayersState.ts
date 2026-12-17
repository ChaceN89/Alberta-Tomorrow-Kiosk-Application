/**
  File: useMapLayersState.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Read and change which layers are shown, and their colours, for the active study area.

  Usage:
  - Called once by ExploreMapExperience with the active area's layers and saved choices.

  Notes:
  - Choices live in the saved map settings, so they come back next visit while saving is on.
  - A saved choice always wins over the module's default; anything not saved uses the default.
 */

// Application code
import { useMapSettings } from '@/save-data/map-settings'
import type { MapLayersContextValue } from './MapLayersContext'
import type { MapLayerDefinition } from './types'

type MapLayersStateOptions = {
  mapKey: string
  areaId: string
  layers: readonly MapLayerDefinition[]
  hasHotspots: boolean
  hasObjects: boolean
}

export function useMapLayersState({
  mapKey,
  areaId,
  layers,
  hasHotspots,
  hasObjects,
}: MapLayersStateOptions): MapLayersContextValue {
  const { getArea, updateArea, updateLayer } = useMapSettings()
  const saved = getArea(mapKey, areaId)

  return {
    layers,
    isLayerVisible: (layer) =>
      saved.layers?.[layer.id]?.visible ?? layer.defaultVisible ?? false,
    setLayerVisible: (layerId, visible) =>
      updateLayer(mapKey, areaId, layerId, { visible }),
    getLayerColor: (layer) => saved.layers?.[layer.id]?.color ?? layer.color,
    setLayerColor: (layerId, color) =>
      updateLayer(mapKey, areaId, layerId, { color }),
    hasObjects,
    areObjectsVisible: saved.objectsVisible ?? true,
    setObjectsVisible: (objectsVisible) =>
      updateArea(mapKey, areaId, { objectsVisible }),
    hasHotspots,
    areHotspotsVisible: saved.hotspotsVisible ?? true,
    setHotspotsVisible: (hotspotsVisible) =>
      updateArea(mapKey, areaId, { hotspotsVisible }),
  }
}
