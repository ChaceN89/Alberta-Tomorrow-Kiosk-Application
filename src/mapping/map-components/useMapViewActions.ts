/**
  File: useMapViewActions.ts | Author: Chace Nielson
  Date Created: Nov 8, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Coordinate startup, experience transitions, reset requests, and flyovers.

  Usage:
  - Used by AlbertaMap to provide its map reset control and module startup.

  Notes:
  - Experience changes retain the map and shared settings; reset restores defaults.
 */

// React
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react'
import type { RefObject } from 'react'

// Map library
import type { MapRef } from 'react-map-gl/maplibre'

// Application code
import type { ModuleMapStartup } from '@/modules/types'
import { getAnimationDuration } from '../map-functions/mapAnimationFunctions'
import { mapCameraSettings } from '@/mapping/map-settings/globalMapSettings'
import type { FlyoverPhase } from '../flyover/types'

type InitialMapView = {
  longitude: number
  latitude: number
  zoom: number
  pitch: number
  bearing: number
}

type UseMapViewActionsOptions = {
  experienceKey: string // Changes when the module or study area changes, which moves the camera to the new start.
  moduleStartup?: ModuleMapStartup
  mapRef: RefObject<MapRef | null>
  initialMapView: InitialMapView
  isMapReady: boolean
  isStyleLoading: boolean
  isTerrainTransitioning: boolean
  flyoverPhase: FlyoverPhase
  onStartFlyover: (pauseAfterEntry: boolean, startSpeed?: number) => void
  onToggleFlyover: () => void
  onMapError: (error: unknown) => void
  onResetComplete: () => void
  onResetMapSettings: () => Promise<boolean>
  onExperienceChange: () => void
  onPrepareExperience: () => Promise<boolean>
}

type MapViewRequest = {
  sequence: number
  kind: 'startup' | 'experience' | 'reset'
}

export function useMapViewActions({
  experienceKey,
  moduleStartup,
  mapRef,
  initialMapView,
  isMapReady,
  isStyleLoading,
  isTerrainTransitioning,
  flyoverPhase,
  onStartFlyover,
  onToggleFlyover,
  onMapError,
  onResetComplete,
  onResetMapSettings,
  onExperienceChange,
  onPrepareExperience,
}: UseMapViewActionsOptions) {
  const [request, setRequest] = useState<MapViewRequest | null>(() =>
    moduleStartup ? { sequence: 0, kind: 'startup' } : null,
  )
  const sequence = useRef(0)
  const previousExperienceKey = useRef(experienceKey)
  const runningSequence = useRef<number | null>(null)
  const exitRequestedSequence = useRef<number | null>(null)
  const isMounted = useRef(false)
  const cancelCameraMove = useRef<(() => void) | null>(null)
  const changeExperience = useEffectEvent(() => {
    sequence.current += 1
    cancelCameraMove.current?.()
    mapRef.current?.getMap().stop()
    onExperienceChange()
    setRequest({ sequence: sequence.current, kind: 'experience' })
  })

  useEffect(() => {
    if (previousExperienceKey.current === experienceKey) return
    previousExperienceKey.current = experienceKey
    changeExperience()
  }, [experienceKey])

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
      cancelCameraMove.current?.()
    }
  }, [])

  const moveToStart = (): Promise<boolean> => {
    const map = mapRef.current?.getMap()
    if (!map) return Promise.resolve(false)

    cancelCameraMove.current?.()

    const center: [number, number] = [
      initialMapView.longitude,
      initialMapView.latitude,
    ]
    const startView = moduleStartup?.view ?? {
      center,
      zoom: initialMapView.zoom,
      pitch: initialMapView.pitch,
      bearing: initialMapView.bearing,
    }

    return new Promise((resolve) => {
      const finish = (arrived: boolean) => {
        map.off('moveend', onArrival)
        cancelCameraMove.current = null
        resolve(arrived)
      }
      const onArrival = () => finish(true)
      cancelCameraMove.current = () => finish(false)
      try {
        map.stop()
        map.once('moveend', onArrival)
        map.flyTo({
          ...startView,
          duration: getAnimationDuration(
            mapCameraSettings.poiNavigationDurationSeconds,
          ),
        })
        if (!map.isMoving()) onArrival()
      } catch (error) {
        finish(false)
        onMapError(error)
      }
    })
  }

  const startConfiguredFlyover = useEffectEvent((speed?: number) => {
    onStartFlyover(false, speed)
  })
  const exitFlyover = useEffectEvent(() => onToggleFlyover())

  const performRequest = useEffectEvent(async (pending: MapViewRequest) => {
    runningSequence.current = pending.sequence
    const isCurrent = () =>
      isMounted.current && sequence.current === pending.sequence
    try {
      if (pending.kind === 'reset' && !(await onResetMapSettings())) return
      if (pending.kind === 'experience' && !(await onPrepareExperience()))
        return
      if (!isCurrent()) return

      // Let updated map settings reach the camera and flight controls.
      await new Promise<void>((resolve) =>
        window.requestAnimationFrame(() => resolve()),
      )
      if (!isCurrent()) return
      const arrived = await moveToStart()
      if (!arrived || !isCurrent()) return
      if (pending.kind !== 'startup') onResetComplete()
      if (moduleStartup?.startFlyover) {
        startConfiguredFlyover(moduleStartup.startSpeed)
      }
    } catch (error) {
      if (isCurrent()) onMapError(error)
    } finally {
      if (isCurrent()) setRequest(null)
    }
  })

  const onResetMapView = useCallback(() => {
    if (!isMapReady || isStyleLoading || isTerrainTransitioning || request)
      return

    sequence.current += 1
    cancelCameraMove.current?.()
    setRequest({ sequence: sequence.current, kind: 'reset' })
  }, [isMapReady, isStyleLoading, isTerrainTransitioning, request])

  useEffect(() => {
    if (
      !request ||
      request.sequence !== sequence.current ||
      runningSequence.current === request.sequence
    )
      return

    if (flyoverPhase === 'flying') {
      if (exitRequestedSequence.current !== request.sequence) {
        exitRequestedSequence.current = request.sequence
        exitFlyover()
      }
      return
    }
    if (
      flyoverPhase !== 'off' ||
      !isMapReady ||
      isStyleLoading ||
      isTerrainTransitioning
    )
      return

    void performRequest(request)
  }, [
    flyoverPhase,
    isMapReady,
    isStyleLoading,
    isTerrainTransitioning,
    request,
  ])

  return {
    onResetMapView,
    isResettingMap: request !== null && request.kind !== 'startup',
    isPreparingFlyover: request !== null && request.kind !== 'reset',
  }
}
