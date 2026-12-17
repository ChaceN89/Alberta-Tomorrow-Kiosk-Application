/**
  File: useMapStartup.ts | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Wait for a rendered opening scene before revealing the map and its controls.

  Usage:
  - AlbertaMap supplies setup, camera, POI, and aircraft readiness.

  Notes:
  - Latches after the first reveal; later tile streaming does not reopen the gate.
 */

// React
import { useCallback, useEffect, useRef, useState } from 'react'

// Map library
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import {
  albertaBoundarySettings,
  mapLoadingSettings,
  terrainSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { isAlbertaBoundaryWallReady } from '../map-functions/createAlbertaBoundaryWallLayer'
import { secondsToMilliseconds } from '../map-functions/mapAnimationFunctions'

type MapStartupOptions = {
  onReady: () => void
  map: MapLibreMap | null
  isSetupReady: boolean
  isCameraReady: boolean
  isPoiDataReady: boolean
  needsAircraft: boolean
  isAircraftReady: boolean
  isBoundaryEnabled: boolean
  isWallEnabled: boolean
}

// Function: Name every condition that still keeps the opening scene from being ready.
function getStartupBlockers(map: MapLibreMap, current: MapStartupOptions) {
  const wallNeeded =
    current.isWallEnabled && albertaBoundarySettings.wallHeightMeters > 0
  const boundaryNeeded = current.isBoundaryEnabled || wallNeeded
  const checks: [string, boolean][] = [
    ['setup', current.isSetupReady],
    ['camera', current.isCameraReady],
    ['points of interest', current.isPoiDataReady],
    ['aircraft', !current.needsAircraft || current.isAircraftReady],
    ['camera still moving', !map.isMoving()],
    ['style loading', !!map.isStyleLoaded()],
    ['tiles loading', !!map.areTilesLoaded()],
    [
      'terrain elevation',
      !map.getTerrain() || map.isSourceLoaded(terrainSettings.sourceId),
    ],
    [
      'Alberta boundary',
      !boundaryNeeded ||
        (!!map.getSource(albertaBoundarySettings.sourceId) &&
          map.isSourceLoaded(albertaBoundarySettings.sourceId)),
    ],
    [
      'boundary wall',
      !wallNeeded ||
        (!!map.getLayer(albertaBoundarySettings.wallLayerId) &&
          isAlbertaBoundaryWallReady(map)),
    ],
  ]
  return checks.filter(([, isReady]) => !isReady).map(([name]) => name)
}

export function useMapStartup(options: MapStartupOptions) {
  const [state, setState] = useState<
    'loading' | 'revealing' | 'waiting' | 'ready' | 'error'
  >('loading')
  const latest = useRef(options)
  useEffect(() => {
    latest.current = options
  })

  const fail = useCallback((cause: unknown) => {
    const failure = cause instanceof Error ? cause : new Error(String(cause))
    console.error('Unable to prepare the opening map scene.', failure)
    setState((current) => (current === 'ready' ? current : 'error'))
  }, [])
  useEffect(() => {
    if (state !== 'loading') return
    const timeout = window.setTimeout(() => {
      const { map, ...rest } = latest.current
      const blockers = map ? getStartupBlockers(map, { map, ...rest }) : ['map']
      fail(
        new Error(
          `Opening map scene timed out. Still waiting for: ${blockers.join(', ') || 'nothing'}.`,
        ),
      )
    }, secondsToMilliseconds(mapLoadingSettings.startupTimeoutSeconds))
    return () => window.clearTimeout(timeout)
  }, [fail, state])

  useEffect(() => {
    const map = options.map
    if (!map || state !== 'loading') return
    let stableSince: number | null = null
    let confirmationFrame = false
    const invalidate = () => {
      stableSince = null
      confirmationFrame = false
    }
    const check = () => {
      const ready = getStartupBlockers(map, latest.current).length === 0
      if (!ready) {
        invalidate()
        return
      }
      stableSince ??= performance.now()
      if (
        performance.now() - stableSince <
        secondsToMilliseconds(mapLoadingSettings.startupReadyDelaySeconds)
      )
        return
      if (!confirmationFrame) {
        confirmationFrame = true
        map.triggerRepaint()
        return
      }
      setState('revealing')
    }
    // Polling requests a confirming render even when the map has become idle.
    const interval = window.setInterval(() => map.triggerRepaint(), 100)
    map.on('render', check)
    map.on('movestart', invalidate)
    map.on('sourcedata', invalidate)
    return () => {
      window.clearInterval(interval)
      map.off('render', check)
      map.off('movestart', invalidate)
      map.off('sourcedata', invalidate)
    }
  }, [options.map, state])

  useEffect(() => {
    if (state !== 'revealing') return
    const timer = window.setTimeout(() => {
      setState('waiting')
    }, secondsToMilliseconds(mapLoadingSettings.revealDurationSeconds))
    return () => window.clearTimeout(timer)
  }, [state])

  useEffect(() => {
    if (state !== 'waiting') return
    const timer = window.setTimeout(() => {
      setState('ready')
      latest.current.onReady()
    }, secondsToMilliseconds(mapLoadingSettings.startupMovementDelaySeconds))
    return () => window.clearTimeout(timer)
  }, [state])

  return {
    state,
    fail,
    isVisible: state !== 'loading' && state !== 'error',
    isLoadingScreenVisible:
      state === 'loading' || state === 'revealing' || state === 'error',
  }
}
