/**
  File: MapControlsContext.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Share map view state and actions with the explore-page controls.

  Usage:
  - Provided by AlbertaMap and consumed by map control components.

  Notes:
  - The map remains the owner of all map behavior.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import { type BasemapStyleId } from '@/mapping/map-settings/globalMapSettings'
import type { BasePoiId } from '@/mapping/POIs/BasePOIList'

export type MapControlsProps = {
  hasMapError: boolean
  isMapReady: boolean
  isStyleLoading: boolean
  isResettingMap: boolean
  isTerrainEnabled: boolean
  isTerrainTransitioning: boolean
  isFlyoverEnabled: boolean
  isFlyoverPaused: boolean
  isFlyoverTransitioning: boolean
  isPreparingFlyover: boolean
  isPlaneAvailable: boolean // False when the active study area has no plane.
  terrainExaggeration: number
  basemapStyleId: BasemapStyleId
  isHillshadeEnabled: boolean
  isAlbertaBoundaryEnabled: boolean
  isAlbertaBoundaryWallEnabled: boolean
  onResetMapView: () => void
  onResetGlobalSettings: () => void // Forgets saved global choices and restores defaults.
  defaultPoisVisible?: boolean
  modulePoisVisible?: boolean
  moduleEntriesVisible?: boolean
  hasModulePois?: boolean
  poiClusterRadius: number
  onTerrainExaggerationChange: (exaggeration: number) => void
  onBasemapStyleChange: (styleId: string) => void
  onHillshadeChange: (enabled: boolean) => void
  onAlbertaBoundaryChange: (enabled: boolean) => void
  onAlbertaBoundaryWallChange: (enabled: boolean) => void
  onDefaultPoisChange?: (enabled: boolean) => void
  onModulePoisChange?: (enabled: boolean) => void
  onModuleEntriesChange?: (enabled: boolean) => void
  onSelectModuleEntry: (moduleId: string) => void
  onPoiClusterRadiusChange: (radius: number) => void
  onToggleTerrain: () => void
  onToggleFlyover: () => void
  onStartFlyover: (
    pauseAfterEntry: boolean,
    startSpeed?: number,
    startAltitude?: number,
  ) => void
  onSetFlyoverPaused: (isPaused: boolean) => void
  onFlyoverTravelTo: (coordinates: [number, number]) => void
  onNavigateToPoi: (poiId: BasePoiId, offset?: [number, number]) => void
}

export type MapControllerControlsProps = Omit<
  MapControlsProps,
  | 'poiClusterRadius'
  | 'onPoiClusterRadiusChange'
  | 'onResetMapView'
  | 'onResetGlobalSettings'
  | 'isResettingMap'
  | 'isFlyoverPaused'
  | 'onSelectModuleEntry'
  | 'isPreparingFlyover'
  | 'isPlaneAvailable'
>

export const MapControlsContext = createContext<MapControlsProps | null>(null)

export function useMapControls() {
  const controls = useContext(MapControlsContext)
  if (!controls) {
    throw new Error('Map controls must be rendered inside an AlbertaMap.')
  }

  return controls
}
