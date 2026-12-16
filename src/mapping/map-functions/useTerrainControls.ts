/**
  File: useTerrainControls.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Manage terrain state, exaggeration, and the 2D/3D transition.

  Usage:
  - Used by useAlbertaMapController.

  Notes:
  - Terrain source and hillshade layers are managed by mapLayerFunctions.
 */

// React
import { useState } from 'react'
import type { RefObject } from 'react'

// Map library
import type { MapRef } from 'react-map-gl/maplibre'
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import {
  mapCameraSettings,
  terrainSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { getAnimationDuration } from './mapAnimationFunctions'
import { ensureTerrainSource } from './mapLayerFunctions'

type UseTerrainControlsOptions = {
  mapRef: RefObject<MapRef | null>
  isMapReady: boolean
  isStyleLoading: boolean
  reportError: (error: unknown) => void
  clearError: () => void
}

// Function: Manage terrain state and actions for the map.
export function useTerrainControls({
  mapRef,
  isMapReady,
  isStyleLoading,
  reportError,
  clearError,
}: UseTerrainControlsOptions) {
  const [isTerrainEnabled, setIsTerrainEnabled] = useState(
    terrainSettings.enabledByDefault,
  )
  const [isTerrainTransitioning, setIsTerrainTransitioning] = useState(false)
  const [terrainExaggeration, setTerrainExaggeration] = useState(
    terrainSettings.defaultExaggeration,
  )

  // Function: Apply or remove terrain and keep the enabled state synchronized.
  const applyTerrain = (enabled: boolean): MapLibreMap | null => {
    const map = mapRef.current?.getMap()
    if (!map || !isMapReady) return null

    try {
      clearError()
      ensureTerrainSource(map)
      map.setTerrain(
        enabled
          ? {
              source: terrainSettings.sourceId,
              exaggeration: terrainExaggeration,
            }
          : null,
      )
      setIsTerrainEnabled(enabled)
      return map
    } catch (error) {
      reportError(error)
      return null
    }
  }

  // Function: Initialize terrain and the camera pitch from startup defaults.
  const initializeTerrain = (map: MapLibreMap) => {
    map.setTerrain(
      terrainSettings.enabledByDefault
        ? {
            source: terrainSettings.sourceId,
            exaggeration: terrainSettings.defaultExaggeration,
          }
        : null,
    )
    map.setMaxPitch(
      terrainSettings.enabledByDefault ? mapCameraSettings.maxPitchDegrees : 0,
    )
  }

  const resetTerrain = (map: MapLibreMap) => {
    initializeTerrain(map)
    setIsTerrainEnabled(terrainSettings.enabledByDefault)
    setTerrainExaggeration(terrainSettings.defaultExaggeration)
  }

  // Function: Validate and apply a new terrain exaggeration value.
  const changeTerrainExaggeration = (exaggeration: number) => {
    try {
      if (
        !Number.isFinite(exaggeration) ||
        !Number.isInteger(
          (exaggeration - terrainSettings.exaggerationMin) /
            terrainSettings.exaggerationStep,
        ) ||
        exaggeration < terrainSettings.exaggerationMin ||
        exaggeration > terrainSettings.exaggerationMax
      ) {
        throw new Error(
          `Terrain exaggeration must be from ${terrainSettings.exaggerationMin} to ${terrainSettings.exaggerationMax} in increments of ${terrainSettings.exaggerationStep}.`,
        )
      }

      const map = mapRef.current?.getMap()
      if (isTerrainEnabled) {
        if (!map || !isMapReady) {
          throw new Error('Cannot update terrain before the map is ready.')
        }

        map.setTerrain({
          source: terrainSettings.sourceId,
          exaggeration,
        })
      }

      setTerrainExaggeration(exaggeration)
      clearError()
    } catch (error) {
      reportError(error)
    }
  }

  // Function: Toggle terrain with a smooth camera transition between 2D and 3D.
  const toggleTerrain = () => {
    if (isTerrainTransitioning || isStyleLoading) return

    const map = mapRef.current?.getMap()
    if (!map || !isMapReady) return

    if (!isTerrainEnabled) {
      const terrainMap = applyTerrain(true)
      if (!terrainMap) return

      let transitionFinished = false
      // Function: End the transition into 3D only once the camera stops moving.
      const finishTransition = () => {
        if (transitionFinished) return
        transitionFinished = true
        terrainMap.off('moveend', finishTransition)
        setIsTerrainTransitioning(false)
      }

      try {
        terrainMap.setMaxPitch(mapCameraSettings.maxPitchDegrees)
        terrainMap.stop()
        setIsTerrainTransitioning(true)
        terrainMap.once('moveend', finishTransition)
        terrainMap.easeTo({
          pitch: mapCameraSettings.defaultTerrainPitchDegrees,
          duration: getAnimationDuration(
            mapCameraSettings.terrainTransitionDurationSeconds,
          ),
        })
        if (!terrainMap.isMoving()) finishTransition()
      } catch (error) {
        terrainMap.off('moveend', finishTransition)
        setIsTerrainTransitioning(false)
        reportError(error)
      }

      return
    }

    setIsTerrainTransitioning(true)
    let transitionFinished = false
    // Function: Remove terrain after the camera returns to a flat view.
    const finishTransition = () => {
      if (transitionFinished) return
      transitionFinished = true
      map.off('moveend', finishTransition)

      try {
        if (map.getPitch() <= 0.5) {
          map.setTerrain(null)
          map.setMaxPitch(0)
          setIsTerrainEnabled(false)
          clearError()
        }
      } catch (error) {
        reportError(error)
      } finally {
        setIsTerrainTransitioning(false)
      }
    }

    try {
      map.stop()
      map.once('moveend', finishTransition)
      map.easeTo({
        pitch: 0,
        duration: getAnimationDuration(
          mapCameraSettings.terrainTransitionDurationSeconds,
        ),
      })
      if (!map.isMoving()) finishTransition()
    } catch (error) {
      map.off('moveend', finishTransition)
      setIsTerrainTransitioning(false)
      reportError(error)
    }
  }

  return {
    isTerrainEnabled,
    isTerrainTransitioning,
    terrainExaggeration,
    applyTerrain,
    initializeTerrain,
    changeTerrainExaggeration,
    toggleTerrain,
    resetTerrain,
  }
}
