/**
  File: useFlyoverControls.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Run flyover mode: spawn the plane, fly it, and drive the map camera behind it.

  Usage:
  - Used by useAlbertaMapController.

  Notes:
  - Entering and exiting are transitions where the player has no control. While
    entering, the camera moves from the current view to the chase camera as the
    plane rises in from below. Exiting turns the plane off screen to the left
    while the camera zooms out to the configured exit view.
  - The camera follows a ground elevation smoothed from the terrain around the
    plane (see terrainSampler), not the exact height under the view center.
  - Flight data changes every frame, so it is kept in refs. React state only
    holds the values the interface shows.
 */

// React
import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

// Map library
import type { MapRef } from 'react-map-gl/maplibre'
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import {
  flightCameraSettings,
  flightMotionSettings,
  flightTransitionSettings,
  mapCameraSettings,
} from '@/mapping/map-settings/globalMapSettings'
import type {
  FlightCamera,
  FlightRuntime,
  FlightState,
  FlyoverPhase,
} from '../types'
import {
  getPoiFreeLookAngles,
  getPoiFreeLookFov,
  type FlightCameraAnchor,
} from '../utils/flightCamera'
import {
  clamp,
  degreesToRadians,
  getAltitudeSpeedMultiplier,
  getBearingDegrees,
  getDistanceMeters,
  getThrottleForSpeed,
  lerp,
  moveAlongHeading,
  normalizeDegrees,
  shortestAngleDelta,
} from '../utils/flightMath'
import { createFlightVisualState } from '../utils/flightVisual'
import { preloadFlightPlane } from '../utils/preloadFlightPlane'
import { sampleGroundElevation } from '../utils/terrainSampler'
import { useFlightDrag } from './useFlightDrag'
import { useFlightInput } from './useFlightInput'
import type { StudyAreaBounds } from '@/mapping/study-areas/types'
import { useFlyoverAnimation } from './useFlyoverAnimation'

type UseFlyoverControlsOptions = {
  isStartupBlocked?: boolean
  bounds?: StudyAreaBounds // Study area the plane must stay inside.
  mapRef: RefObject<MapRef | null>
  isMapReady: boolean
  isStyleLoading: boolean
  isTerrainTransitioning: boolean
  applyTerrain: (enabled: boolean) => MapLibreMap | null
  reportError: (error: unknown) => void
  takeInitialSpawn?: () => Pick<
    FlightState,
    'longitude' | 'latitude' | 'headingDegrees'
  > | null
}

// Function: Read the map camera as a flight camera.
function readMapCamera(map: MapLibreMap): FlightCamera {
  const center = map.getCenter()
  return {
    center: [center.lng, center.lat],
    zoom: map.getZoom(),
    bearing: map.getBearing(),
    pitch: map.getPitch(),
    elevation: map.getCenterElevation(),
  }
}

// Function: Run flyover mode and expose its state to the map controls.
export function useFlyoverControls({
  isStartupBlocked = false,
  bounds,
  mapRef,
  isMapReady,
  isStyleLoading,
  isTerrainTransitioning,
  applyTerrain,
  reportError,
  takeInitialSpawn,
}: UseFlyoverControlsOptions) {
  const [phase, setPhase] = useState<FlyoverPhase>('off')
  const [isPaused, setIsPaused] = useState(false)
  const [altitudeMeters, setAltitudeMeters] = useState(
    flightTransitionSettings.startAltitudeMeters,
  )
  const [speedMetersPerSecond, setSpeedMetersPerSecond] = useState(
    flightMotionSettings.defaultSpeedMetersPerSecond,
  )
  const phaseRef = useRef<FlyoverPhase>('off')
  const isPausedRef = useRef(false)
  const startupBlockedRef = useRef(isStartupBlocked)
  useEffect(() => {
    startupBlockedRef.current = isStartupBlocked
  }, [isStartupBlocked])
  const boundsRef = useRef(bounds)
  useEffect(() => {
    boundsRef.current = bounds
  }, [bounds])
  const runtimeRef = useRef<FlightRuntime | null>(null)
  const cameraAnchorRef = useRef<FlightCameraAnchor | null>(null)
  const flightPositionRef = useRef<FlightState | null>(null)
  const visualRef = useRef(createFlightVisualState())
  const reportErrorRef = useRef(reportError)
  const pausedAtRef = useRef<number | null>(null)
  const pauseAfterEntryRef = useRef(false)
  const isActive = phase !== 'off'
  const viewRef = useRef({
    yaw: 0,
    pitch: 0,
    fov: flightCameraSettings.fovDefaultDegrees,
    freeLookProgress: 0,
  })

  useEffect(() => {
    reportErrorRef.current = reportError
  })

  // Function: Keep the phase readable by the frame loop and the interface.
  const changePhase = useCallback((next: FlyoverPhase) => {
    phaseRef.current = next
    setPhase(next)
  }, [])

  // Function: Pause or resume the plane's flight.
  const setFlyoverPaused = useCallback((shouldPause: boolean) => {
    if (phaseRef.current === 'entering') {
      pauseAfterEntryRef.current = shouldPause
      return
    }
    if (phaseRef.current !== 'flying') return

    if (isPausedRef.current === shouldPause) return

    const now = performance.now()
    if (shouldPause) {
      pausedAtRef.current = now
    } else if (pausedAtRef.current !== null) {
      const pausedDuration = now - pausedAtRef.current
      const runtime = runtimeRef.current
      if (runtime) {
        runtime.transitionStartedAt += pausedDuration
        if (runtime.travel) runtime.travel.startedAt += pausedDuration
      }
      pausedAtRef.current = null
    }

    isPausedRef.current = shouldPause
    setIsPaused(shouldPause)
  }, [])

  const togglePause = useCallback(() => {
    if (phaseRef.current !== 'flying') return

    setFlyoverPaused(!isPausedRef.current)
  }, [setFlyoverPaused])

  const resumeFromPoi = useCallback(() => {
    const runtime = runtimeRef.current
    if (!runtime || phaseRef.current !== 'flying') return

    const altitudeMultiplier = getAltitudeSpeedMultiplier(
      runtime.flight.altitudeMeters,
    )
    runtime.flight.speedMetersPerSecond = Math.min(
      runtime.flight.speedMetersPerSecond,
      flightTransitionSettings.poiArrivalSpeedMetersPerSecond *
        altitudeMultiplier,
    )
    runtime.throttle = Math.min(
      runtime.throttle,
      getThrottleForSpeed(
        runtime.flight.speedMetersPerSecond / altitudeMultiplier,
      ),
    )
    setSpeedMetersPerSecond(
      Math.round(runtime.flight.speedMetersPerSecond / 10) * 10,
    )
    setFlyoverPaused(false)
  }, [setFlyoverPaused])

  // Function: Leave flyover mode from the keyboard.
  const stopFlyoverRef = useRef<() => void>(() => {})
  const exitFromKeyboard = useCallback(() => stopFlyoverRef.current(), [])

  const inputRef = useFlightInput({
    isActive: isActive && !isStartupBlocked,
    onTogglePause: togglePause,
    onExit: exitFromKeyboard,
  })
  const {
    inputRef: pointerInputRef,
    isFreeLooking,
    enterPoiLook,
    clearPoiLook,
  } = useFlightDrag({
    isActive: phase === 'flying' && !isStartupBlocked,
    mapRef,
    viewRef,
  })

  // Function: Spawn the plane at the center of the map and begin the entry transition.
  const startFlyover = (
    pauseAfterEntry = false,
    requestedStartSpeed = flightMotionSettings.defaultSpeedMetersPerSecond,
    requestedStartAltitude?: number,
  ) => {
    if (
      phaseRef.current !== 'off' ||
      isStyleLoading ||
      isTerrainTransitioning
    ) {
      return
    }

    const map = applyTerrain(true)
    if (!map) return

    try {
      map.stop()
      map.setMaxPitch(mapCameraSettings.maxPitchDegrees)
      const startCamera = readMapCamera(map)
      const spawn = takeInitialSpawn?.()
      const bearing = normalizeDegrees(
        spawn?.headingDegrees ?? startCamera.bearing,
      )
      const startAltitude = clamp(
        requestedStartAltitude ??
          (spawn
            ? flightTransitionSettings.linkStartAltitudeMeters
            : flightTransitionSettings.startAltitudeMeters),
        flightMotionSettings.minAltitudeMeters,
        flightMotionSettings.maxAltitudeMeters,
      )
      // The camera backs up first: the plane spawns behind the view center, by
      // the distance the chase camera looks ahead, so the view lands where it was.
      const { longitude, latitude } =
        spawn ??
        moveAlongHeading(
          startCamera.center[0],
          startCamera.center[1],
          bearing + 180,
          startAltitude *
            Math.tan(degreesToRadians(flightCameraSettings.pitchDegrees)) *
            flightTransitionSettings.startBackupScale,
        )
      const ground =
        sampleGroundElevation(map, longitude, latitude) ?? startCamera.elevation

      // Flight sets the camera height itself, so the view center stops following the ground.
      map.setCenterClampedToGround(false)
      map.setCenterElevation(startCamera.elevation)

      const baseStartSpeed = clamp(
        requestedStartSpeed,
        flightMotionSettings.minSpeedMetersPerSecond,
        flightMotionSettings.maxSpeedMetersPerSecond,
      )
      const startSpeed =
        baseStartSpeed * getAltitudeSpeedMultiplier(startAltitude)
      runtimeRef.current = {
        flight: {
          longitude,
          latitude,
          altitudeMeters: startAltitude,
          headingDegrees: bearing,
          speedMetersPerSecond: startSpeed,
        },
        cameraBearing: bearing,
        turnRate: 0,
        throttle: getThrottleForSpeed(baseStartSpeed),
        climbRate: 0,
        groundElevation: ground,
        targetGroundElevation: ground,
        lastTerrainSampleAt: performance.now(),
        travel: null,
        transitionStartedAt: performance.now(),
        startCamera,
        hasDistantStart: Boolean(
          spawn &&
          (Math.abs(startCamera.center[0] - spawn.longitude) > 0.01 ||
            Math.abs(startCamera.center[1] - spawn.latitude) > 0.01),
        ),
        exitFrom: { yawDegrees: 0, pitchDegrees: 0, rollDegrees: 0 },
        exitCameraFrom: startCamera,
        exitCameraTo: startCamera,
      }
      flightPositionRef.current = runtimeRef.current.flight
      visualRef.current = createFlightVisualState()
      setAltitudeMeters(startAltitude)
      setSpeedMetersPerSecond(Math.round(startSpeed / 10) * 10)
      pauseAfterEntryRef.current = pauseAfterEntry
      isPausedRef.current = false
      pausedAtRef.current = null
      setIsPaused(false)

      // Release focus from the toggle after a pointer press so the keys reach the flight.
      const focused = document.activeElement
      if (
        focused instanceof HTMLElement &&
        !focused.matches(':focus-visible')
      ) {
        focused.blur()
      }

      changePhase('entering')
    } catch (error) {
      map.setCenterClampedToGround(true)
      reportError(error)
    }
  }

  // Function: Begin turning the plane off screen while the camera zooms out.
  const stopFlyover = () => {
    const runtime = runtimeRef.current
    const map = mapRef.current?.getMap()
    if (phaseRef.current !== 'flying' || !runtime || !map) return

    const visual = visualRef.current
    clearPoiLook()
    runtime.exitFrom = {
      yawDegrees: visual.yawDegrees,
      pitchDegrees: visual.pitchDegrees,
      rollDegrees: visual.rollDegrees,
    }
    const from = readMapCamera(map)
    runtime.exitCameraFrom = from
    runtime.exitCameraTo = {
      ...from,
      zoom: Math.min(from.zoom, flightTransitionSettings.exitZoom),
      pitch: flightTransitionSettings.exitPitchDegrees,
      elevation: map.queryTerrainElevation(from.center) ?? from.elevation,
    }
    runtime.travel = null
    runtime.transitionStartedAt = performance.now()
    isPausedRef.current = false
    setIsPaused(false)
    changePhase('exiting')
  }

  // Function: Carry the plane quickly toward a map position. It climbs along the
  // way, returns to its starting altitude, and stops where the position is at the
  // center of the view.
  const travelTo = (coordinates: [number, number]) => {
    const runtime = runtimeRef.current
    if (phaseRef.current !== 'flying' || !runtime) return

    if (isPausedRef.current) setFlyoverPaused(false)
    const { flight } = runtime
    const from: [number, number] = [flight.longitude, flight.latitude]
    const startAltitude = runtime.travel?.startAltitude ?? flight.altitudeMeters
    const distance = getDistanceMeters(from, coordinates)
    const arrivalDistance =
      startAltitude *
      Math.tan(degreesToRadians(flightCameraSettings.pitchDegrees)) *
      flightTransitionSettings.poiArrivalViewScale
    const shortOfTarget =
      distance > 0 ? Math.max(0, distance - arrivalDistance) / distance : 0

    runtime.travel = {
      from,
      to: [
        lerp(from[0], coordinates[0], shortOfTarget),
        lerp(from[1], coordinates[1], shortOfTarget),
      ],
      startedAt: performance.now(),
      fromHeading: flight.headingDegrees,
      headingChange: shortestAngleDelta(
        flight.headingDegrees,
        getBearingDegrees(from, coordinates),
      ),
      startAltitude,
      peakAltitude: clamp(
        distance * flightTransitionSettings.poiPeakAltitudeRatio,
        startAltitude,
        flightMotionSettings.maxAltitudeMeters,
      ),
    }
  }

  const toggleFlyover = (
    startPaused = false,
    requestedStartSpeed = flightMotionSettings.defaultSpeedMetersPerSecond,
    requestedStartAltitude?: number,
  ) => {
    if (phaseRef.current === 'off') {
      startFlyover(startPaused, requestedStartSpeed, requestedStartAltitude)
    } else stopFlyover()
  }

  const pauseAtPosition = useCallback(
    (
      coordinates: [number, number, number],
      poiCoordinates: [number, number],
      poiFov?: number,
    ) => {
      const runtime = runtimeRef.current
      const map = mapRef.current?.getMap()
      if (!runtime || !map || phaseRef.current !== 'flying') return
      runtime.flight.longitude = coordinates[0]
      runtime.flight.latitude = coordinates[1]
      runtime.flight.altitudeMeters = coordinates[2] - runtime.groundElevation
      setAltitudeMeters(Math.round(runtime.flight.altitudeMeters))
      runtime.travel = null
      const terrain =
        map.queryTerrainElevation(poiCoordinates) ?? runtime.groundElevation
      const fieldOfView = getPoiFreeLookFov(poiFov)
      const { yaw, pitch } = getPoiFreeLookAngles(
        runtime,
        poiCoordinates,
        terrain,
        fieldOfView,
        cameraAnchorRef.current ?? undefined,
      )
      enterPoiLook(yaw, pitch, fieldOfView)
      setFlyoverPaused(true)
    },
    [mapRef, setFlyoverPaused, enterPoiLook],
  )

  const getFlightElevation = useCallback(() => {
    const runtime = runtimeRef.current
    return runtime
      ? runtime.groundElevation + runtime.flight.altitudeMeters
      : null
  }, [])

  useEffect(() => {
    stopFlyoverRef.current = stopFlyover
  })

  useEffect(() => {
    if (isMapReady) preloadFlightPlane()
  }, [isMapReady])

  // Pointer and keyboard map gestures would fight the flight camera. Flyover also
  // takes over the view center's height, which is handed back when it ends.
  useEffect(() => {
    if (!isActive) return

    const map = mapRef.current?.getMap()
    if (!map) return

    const handlers = [
      map.scrollZoom,
      map.boxZoom,
      map.dragRotate,
      map.dragPan,
      map.keyboard,
      map.doubleClickZoom,
      map.touchZoomRotate,
      map.touchPitch,
    ].filter((handler) => handler.isEnabled())
    handlers.forEach((handler) => handler.disable())
    const previousFov = map.getVerticalFieldOfView()
    viewRef.current = {
      yaw: 0,
      pitch: 0,
      fov: flightCameraSettings.fovDefaultDegrees,
      freeLookProgress: 0,
    }
    map.setVerticalFieldOfView(flightCameraSettings.fovDefaultDegrees)

    return () => {
      try {
        handlers.forEach((handler) => handler.enable())
        map.setCenterClampedToGround(true)
        map.setVerticalFieldOfView(previousFov)
      } catch (error) {
        console.error('Unable to restore map controls.', error)
      }
    }
  }, [isActive, mapRef])

  useFlyoverAnimation({
    phase,
    mapRef,
    inputRef,
    pointerInputRef,
    runtimeRef,
    visualRef,
    cameraAnchorRef,
    viewRef,
    startupBlockedRef,
    boundsRef,
    isPausedRef,
    pausedAtRef,
    pauseAfterEntryRef,
    reportErrorRef,
    setAltitudeMeters,
    setSpeedMetersPerSecond,
    setIsPaused,
    changePhase,
  })

  return {
    flyoverPhase: phase,
    isFlyoverEnabled: isActive,
    isFlyoverTransitioning: phase === 'entering' || phase === 'exiting',
    isFlyoverPaused: isPaused,
    isFreeLooking,
    clearPoiFocus: clearPoiLook,
    setFlyoverPaused,
    flyoverAltitudeMeters: altitudeMeters,
    flyoverSpeedMetersPerSecond: speedMetersPerSecond,
    flightVisualRef: visualRef,
    toggleFlyover,
    flightPositionRef,
    getFlightElevation,
    pauseAtPosition,
    resumeFromPoi,
    travelTo,
  }
}
