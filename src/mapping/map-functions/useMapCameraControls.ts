/**
  File: useMapCameraControls.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Manage terrain-aware camera navigation to points of interest.

  Usage:
  - Used by useAlbertaMapController.

  Notes:
  - Terrain setup is delegated to useTerrainControls.
 */

// Map library
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import { getBasePoi, type BasePoiId } from '@/mapping/POIs/BasePOIList'
import { mapCameraSettings } from '@/mapping/map-settings/globalMapSettings'
import { getAnimationDuration } from './mapAnimationFunctions'

type UseMapCameraControlsOptions = {
  isStyleLoading: boolean
  isTerrainTransitioning: boolean
  applyTerrain: (enabled: boolean) => MapLibreMap | null
  reportError: (error: unknown) => void
  clearError: () => void
}

// Function: Manage the map camera and navigation state and callbacks.
export function useMapCameraControls({
  isStyleLoading,
  isTerrainTransitioning,
  applyTerrain,
  reportError,
  clearError,
}: UseMapCameraControlsOptions) {
  // Function: Fly to a configured POI and enable terrain for its view.
  const navigateToPoi = (poiId: BasePoiId, offset?: [number, number]) => {
    if (isTerrainTransitioning || isStyleLoading) return

    let poi: ReturnType<typeof getBasePoi>
    try {
      poi = getBasePoi(poiId)
    } catch (error) {
      reportError(error)
      return
    }

    const map = applyTerrain(true)
    if (!map) return

    try {
      map.setMaxPitch(mapCameraSettings.maxPitchDegrees)
      map.flyTo({
        ...poi.view,
        offset,
        duration: getAnimationDuration(
          mapCameraSettings.poiNavigationDurationSeconds,
        ),
      })
      clearError()
    } catch (error) {
      reportError(error)
    }
  }

  return {
    navigateToPoi,
  }
}
