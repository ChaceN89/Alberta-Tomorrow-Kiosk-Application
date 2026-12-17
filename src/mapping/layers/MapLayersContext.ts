/**
  File: MapLayersContext.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Share the active study area's layer choices between the map and the layers panel.

  Usage:
  - Provided by ExploreMapExperience; read with useMapLayersContext.

  Notes:
  - The panel doubles as the legend, so colours come from here for both.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { MapLayerDefinition } from './types'

export type MapLayersContextValue = {
  layers: readonly MapLayerDefinition[]
  isLayerVisible: (layer: MapLayerDefinition) => boolean
  setLayerVisible: (layerId: string, isVisible: boolean) => void
  getLayerColor: (layer: MapLayerDefinition) => string
  setLayerColor: (layerId: string, color: string) => void
  hasObjects: boolean
  areObjectsVisible: boolean
  setObjectsVisible: (isVisible: boolean) => void
  hasHotspots: boolean
  areHotspotsVisible: boolean
  setHotspotsVisible: (isVisible: boolean) => void
}

export const MapLayersContext = createContext<MapLayersContextValue | null>(
  null,
)

export function useMapLayersContext() {
  const context = useContext(MapLayersContext)
  if (!context) {
    throw new Error('Map layers must be used inside their provider.')
  }
  return context
}
