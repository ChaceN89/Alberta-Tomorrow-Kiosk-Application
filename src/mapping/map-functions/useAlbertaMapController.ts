/**
  File: useAlbertaMapController.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Connect map state, layer, terrain, camera, and flyover controls.

  Usage:
  - Used by AlbertaMap to connect map events and map controls.

  Notes:
  - Individual controls are managed by focused hooks in map-functions.
 */

// React
import { useCallback, useEffect, useRef, useState } from 'react'

// Map library
import type { MapRef } from 'react-map-gl/maplibre'
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import type { MapControllerControlsProps } from '../components/MapControlsContext'
import {
  mapCameraSettings,
  terrainSettings,
  getBasemapStyle,
  getStartupBasemapStyleId,
} from '@/mapping/map-settings/globalMapSettings'
import type { StudyAreaBounds } from '../study-areas/types'
import { useFlyoverControls } from '../flyover/hooks/useFlyoverControls'
import { useBaseMapFlightSpawn } from '../flyover/hooks/useBaseMapFlightSpawn'
import { useMapCameraControls } from './useMapCameraControls'
import { useMapLayerControls } from './useMapLayerControls'
import { useTerrainControls } from './useTerrainControls'
import { MAP_ERROR_PREVIEW_EVENT } from '../mapErrorPreview'

// Function: Coordinate map state and control hooks for the Alberta map.
export function useAlbertaMapController(
  startSatellite?: boolean,
  isBaseMap = false,
  isStartupBlocked = false,
  flightBounds?: StudyAreaBounds,
) {
  const mapRef = useRef<MapRef>(null)
  const [mapInstance, setMapInstance] = useState<MapLibreMap | null>(null)
  const [isMapReady, setIsMapReady] = useState(false)
  const [isStyleLoading, setIsStyleLoading] = useState(false)
  const [hasMapError, setHasMapError] = useState(false)
  const [isMapErrorPreview, setIsMapErrorPreview] = useState(false)
  const initialSpawn = useBaseMapFlightSpawn(mapInstance, isMapReady, isBaseMap)

  // Function: Log map failures and expose them to the map settings UI.
  const reportError = (error: unknown) => {
    console.error('Alberta map error:', error)
    setHasMapError(true)
  }

  // Function: Clear the map error state after an operation succeeds.
  const clearError = () => setHasMapError(false)

  useEffect(() => {
    if (!import.meta.env.DEV) return
    const previewError = (event: Event) =>
      setIsMapErrorPreview(
        !(event as CustomEvent<string>).detail ||
          (event as CustomEvent<string>).detail !== 'close',
      )
    window.addEventListener(MAP_ERROR_PREVIEW_EVENT, previewError)
    return () =>
      window.removeEventListener(MAP_ERROR_PREVIEW_EVENT, previewError)
  }, [])

  const terrainControls = useTerrainControls({
    mapRef,
    isMapReady,
    isStyleLoading,
    reportError,
    clearError,
  })

  const flyoverControls = useFlyoverControls({
    isStartupBlocked,
    bounds: flightBounds,
    mapRef,
    isMapReady,
    isStyleLoading,
    isTerrainTransitioning: terrainControls.isTerrainTransitioning,
    applyTerrain: terrainControls.applyTerrain,
    reportError,
    takeInitialSpawn: initialSpawn.takeInitialSpawn,
  })

  const layerControls = useMapLayerControls({
    mapRef,
    isMapReady,
    startSatellite,
    isTerrainEnabled: terrainControls.isTerrainEnabled,
    terrainExaggeration: terrainControls.terrainExaggeration,
    setIsStyleLoading,
    reportError,
    clearError,
  })

  const initialMapView = {
    ...mapCameraSettings.initialView,
    pitch: terrainSettings.enabledByDefault
      ? mapCameraSettings.defaultTerrainPitchDegrees
      : mapCameraSettings.initialView.pitch,
  }

  const cameraControls = useMapCameraControls({
    isStyleLoading,
    isTerrainTransitioning: terrainControls.isTerrainTransitioning,
    applyTerrain: terrainControls.applyTerrain,
    reportError,
    clearError,
  })

  // Function: Apply startup layers and map defaults when MapLibre finishes loading.
  const initializeMap = (map: MapLibreMap) => {
    try {
      layerControls.initializeMapLayers(map, layerControls.basemapStyleId)
      terrainControls.initializeTerrain(map)
      setMapInstance(map)

      setIsMapReady(true)
    } catch (error) {
      reportError(error)
    }
  }

  const onMapAvailable = useCallback(
    (map: MapLibreMap | null) => setMapInstance(map),
    [],
  )

  const resetMapSettings = async () => {
    if (!(await layerControls.resetMapLayers())) return false
    const map = mapRef.current?.getMap()
    if (!map) return false
    terrainControls.resetTerrain(map)
    return true
  }

  // Function: Report MapLibre errors and end any pending style loading state.
  const handleMapError = (error: unknown) => {
    reportError(error)
    setIsStyleLoading(false)
  }

  const controls: MapControllerControlsProps = {
    hasMapError: hasMapError || isMapErrorPreview,
    isMapErrorPreview,
    isMapReady,
    isStyleLoading,
    isTerrainEnabled: terrainControls.isTerrainEnabled,
    isTerrainTransitioning: terrainControls.isTerrainTransitioning,
    isFlyoverEnabled: flyoverControls.isFlyoverEnabled,
    isFlyoverTransitioning: flyoverControls.isFlyoverTransitioning,
    terrainExaggeration: terrainControls.terrainExaggeration,
    basemapStyleId: layerControls.basemapStyleId,
    isHillshadeEnabled: layerControls.isHillshadeEnabled,
    isAlbertaBoundaryEnabled: layerControls.isAlbertaBoundaryEnabled,
    isAlbertaBoundaryWallEnabled: layerControls.isAlbertaBoundaryWallEnabled,
    onTerrainExaggerationChange: terrainControls.changeTerrainExaggeration,
    onBasemapStyleChange: layerControls.changeBasemapStyle,
    onHillshadeChange: layerControls.changeHillshade,
    onAlbertaBoundaryChange: layerControls.changeAlbertaBoundaryVisibility,
    onAlbertaBoundaryWallChange:
      layerControls.changeAlbertaBoundaryWallVisibility,
    onToggleTerrain: () => {
      initialSpawn.runTerrainToggle(terrainControls.toggleTerrain)
    },
    onToggleFlyover: () => flyoverControls.toggleFlyover(),
    onStartFlyover: flyoverControls.toggleFlyover,
    onSetFlyoverPaused: flyoverControls.setFlyoverPaused,
    onFlyoverTravelTo: flyoverControls.travelTo,
    onNavigateToPoi: cameraControls.navigateToPoi,
  }

  const flyover = {
    phase: flyoverControls.flyoverPhase,
    isPaused: flyoverControls.isFlyoverPaused,
    altitudeMeters: flyoverControls.flyoverAltitudeMeters,
    speedMetersPerSecond: flyoverControls.flyoverSpeedMetersPerSecond,
    visualRef: flyoverControls.flightVisualRef,
    positionRef: flyoverControls.flightPositionRef,
    getFlightElevation: flyoverControls.getFlightElevation,
    pauseAtPosition: flyoverControls.pauseAtPosition,
    resumeFromPoi: flyoverControls.resumeFromPoi,
    clearPoiFocus: flyoverControls.clearPoiFocus,
    isFreeLooking: flyoverControls.isFreeLooking,
  }

  return {
    controls,
    flyover,
    mapRef,
    mapInstance,
    initialMapView,
    mapStyle: getBasemapStyle(layerControls.basemapStyleId).style,
    minZoom: mapCameraSettings.zoomMin,
    maxZoom: mapCameraSettings.zoomMax,
    onMapLoad: initializeMap,
    onMapAvailable,
    onMapError: handleMapError,
    resetMapSettings,
    prepareExperience: () =>
      startSatellite === undefined
        ? Promise.resolve(true)
        : layerControls.changeBasemapStyle(
            getStartupBasemapStyleId(startSatellite),
          ),
    resetInitialSpawn: initialSpawn.resetInitialSpawn,
  }
}
