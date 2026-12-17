/**
  File: useMapLayersState.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Track which layers are shown and what colour each one is.

  Usage:
  - Called once by ExploreMapExperience with the active area's layers.

  Notes:
  - Choices are kept for the visit only and are keyed by layer id, so they survive area changes.
 */

// React
import { useState } from 'react'

// Application code
import type { MapLayersContextValue } from './MapLayersContext'
import type { MapLayerDefinition } from './types'

export function useMapLayersState(
  layers: readonly MapLayerDefinition[],
  hasHotspots: boolean,
  hasObjects: boolean,
): MapLayersContextValue {
  const [visibility, setVisibility] = useState<Record<string, boolean>>({})
  const [colors, setColors] = useState<Record<string, string>>({})
  const [areHotspotsVisible, setHotspotsVisible] = useState(true)
  const [areObjectsVisible, setObjectsVisible] = useState(true)

  return {
    layers,
    isLayerVisible: (layer) =>
      visibility[layer.id] ?? layer.defaultVisible ?? false,
    setLayerVisible: (layerId, isVisible) =>
      setVisibility((current) => ({ ...current, [layerId]: isVisible })),
    getLayerColor: (layer) => colors[layer.id] ?? layer.color,
    setLayerColor: (layerId, color) =>
      setColors((current) => ({ ...current, [layerId]: color })),
    hasObjects,
    areObjectsVisible,
    setObjectsVisible,
    hasHotspots,
    areHotspotsVisible,
    setHotspotsVisible,
  }
}
