/**
  File: useFlyoverAnimation.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Advance flyover transitions and update the map camera and plane each frame.

  Usage:
  - Called by useFlyoverControls with the active flight refs and state setters.

  Notes:
  - Continuous flight values stay in refs; React state is published for readouts.
 */

// React
import { useEffect } from 'react'
import type { RefObject } from 'react'

// Map library
import type { MapRef } from 'react-map-gl/maplibre'

// Application code
import {
  flightCameraSettings,
  flightMotionSettings,
  flightTransitionSettings,
} from '@/mapping/map-settings/globalMapSettings'
import {
  getAnimationDuration,
  getSettlingProgress,
  secondsToMilliseconds,
} from '../../map-functions/mapAnimationFunctions'
import type {
  FlightInput,
  FlightRuntime,
  FlightVisualState,
  FlyoverPhase,
} from '../types'
import type { useFlightDrag } from './useFlightDrag'
import {
  blendCameras,
  blendEntryCameras,
  getEntryFlightProgress,
  getFlightCamera,
  updateFlightCameraAnchor,
} from '../utils/flightCamera'
import {
  advanceFlight,
  approach,
  clamp,
  easeInOutCubic,
  getThrottleForSpeed,
  IDLE_FLIGHT_INPUT,
  lerp,
  normalizeDegrees,
  shortestAngleDelta,
} from '../utils/flightMath'
import {
  applyEnterVisual,
  applyExitVisual,
  updateFlightVisual,
} from '../utils/flightVisual'
import { keepInsideBounds, steerAtBoundary } from '../utils/flightBounds'
import { sampleGroundElevation } from '../utils/terrainSampler'
import type { FlightCameraAnchor } from '../utils/flightCamera'
import type { StudyAreaBounds } from '@/mapping/study-areas/types'

const READOUT_PUBLISH_INTERVAL = 100

type RefLike<T> = {
  current: T
}

type FlightView = {
  yaw: number
  pitch: number
  fov: number
  freeLookProgress: number
}

type UseFlyoverAnimationOptions = {
  phase: FlyoverPhase
  mapRef: RefObject<MapRef | null>
  inputRef: RefLike<FlightInput>
  pointerInputRef: ReturnType<typeof useFlightDrag>['inputRef']
  runtimeRef: RefLike<FlightRuntime | null>
  visualRef: RefLike<FlightVisualState>
  cameraAnchorRef: RefLike<FlightCameraAnchor | null>
  viewRef: RefLike<FlightView>
  startupBlockedRef: RefLike<boolean>
  boundsRef: RefLike<StudyAreaBounds | undefined>
  isPausedRef: RefLike<boolean>
  pausedAtRef: RefLike<number | null>
  pauseAfterEntryRef: RefLike<boolean>
  reportErrorRef: RefLike<(error: unknown) => void>
  setAltitudeMeters: (altitude: number) => void
  setSpeedMetersPerSecond: (speed: number) => void
  setIsPaused: (paused: boolean) => void
  changePhase: (phase: FlyoverPhase) => void
}

function getTransitionProgress(
  now: number,
  startedAt: number,
  durationSeconds: number,
) {
  const animatedDuration = getAnimationDuration(durationSeconds)
  return animatedDuration <= 0
    ? 1
    : clamp((now - startedAt) / animatedDuration, 0, 1)
}

export function useFlyoverAnimation({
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
}: UseFlyoverAnimationOptions) {
  useEffect(() => {
    if (phase === 'off') return

    const map = mapRef.current?.getMap()
    const runtime = runtimeRef.current
    if (!map || !runtime) return

    const visual = visualRef.current
    const cameraAnchor = {
      longitude: runtime.flight.longitude,
      latitude: runtime.flight.latitude,
      altitudeMeters: runtime.flight.altitudeMeters,
      groundElevation: runtime.groundElevation,
    }
    cameraAnchorRef.current = cameraAnchor
    let frameId = 0
    let lastTime = performance.now()
    let lastReadoutPublish = 0
    let stabilization = 0
    const flightInput: FlightInput = { turn: 0, climb: 0, throttle: 0 }

    const abortFlight = (error: unknown) => {
      window.cancelAnimationFrame(frameId)
      visual.isVisible = false
      reportErrorRef.current(error)
      changePhase('off')
    }

    const updateGround = (now: number, seconds: number) => {
      if (
        now - runtime.lastTerrainSampleAt >=
        secondsToMilliseconds(flightCameraSettings.terrainSampleIntervalSeconds)
      ) {
        runtime.lastTerrainSampleAt = now
        const ground = sampleGroundElevation(
          map,
          runtime.flight.longitude,
          runtime.flight.latitude,
        )
        if (ground !== null) runtime.targetGroundElevation = ground
      }

      runtime.groundElevation = approach(
        runtime.groundElevation,
        runtime.targetGroundElevation,
        runtime.targetGroundElevation > runtime.groundElevation
          ? flightCameraSettings.terrainRiseSettleSeconds
          : flightCameraSettings.terrainFallSettleSeconds,
        seconds,
      )
    }

    const advanceTravel = (
      now: number,
      seconds: number,
      previousAltitude: number,
    ) => {
      const { travel, flight } = runtime
      if (!travel) return

      const progress = getTransitionProgress(
        now,
        travel.startedAt,
        flightTransitionSettings.poiTravelDurationSeconds,
      )
      const eased = easeInOutCubic(progress)
      flight.longitude = lerp(travel.from[0], travel.to[0], eased)
      flight.latitude = lerp(travel.from[1], travel.to[1], eased)
      flight.headingDegrees = normalizeDegrees(
        travel.fromHeading + travel.headingChange * eased,
      )
      flight.altitudeMeters = lerp(
        travel.startAltitude,
        travel.peakAltitude,
        Math.sin(Math.PI * progress),
      )
      runtime.climbRate =
        seconds > 0 ? (flight.altitudeMeters - previousAltitude) / seconds : 0
      if (progress >= 1) {
        runtime.travel = null
        runtime.throttle = Math.min(
          runtime.throttle,
          getThrottleForSpeed(
            flightTransitionSettings.poiArrivalSpeedMetersPerSecond,
          ),
        )
        runtime.climbRate = 0
      }
    }

    const tick = (now: number) => {
      frameId = window.requestAnimationFrame(tick)
      const seconds = clamp(
        (now - lastTime) / 1000,
        0,
        flightMotionSettings.maxFrameSeconds,
      )
      lastTime = now

      try {
        const viewportHeight = map.getCanvas().clientHeight
        const fov = map.getVerticalFieldOfView()

        if (phase === 'entering') {
          const progress = getTransitionProgress(
            now,
            runtime.transitionStartedAt,
            flightTransitionSettings.enterDurationSeconds +
              (runtime.hasDistantStart
                ? flightTransitionSettings.baseMapRelocationDurationSeconds
                : 0),
          )
          const flightProgress = getEntryFlightProgress(
            progress,
            runtime.hasDistantStart,
          )
          if (
            !startupBlockedRef.current &&
            (!runtime.hasDistantStart || flightProgress > 0)
          )
            advanceFlight(runtime, IDLE_FLIGHT_INPUT, seconds)
          updateGround(now, seconds)
          map.jumpTo(
            blendEntryCameras(
              runtime.startCamera,
              getFlightCamera(runtime, viewportHeight, fov),
              progress,
              runtime.hasDistantStart,
            ),
          )
          updateFlightVisual(visual, runtime)
          applyEnterVisual(visual, flightProgress)
          visual.isVisible = !runtime.hasDistantStart || flightProgress > 0
          if (progress >= 1) {
            changePhase('flying')
            if (pauseAfterEntryRef.current) {
              pauseAfterEntryRef.current = false
              pausedAtRef.current = now
              isPausedRef.current = true
              setIsPaused(true)
            }
          }
        } else if (phase === 'flying') {
          if (startupBlockedRef.current) {
            const previousGround = runtime.groundElevation
            updateGround(now, seconds)
            runtime.groundElevation = runtime.targetGroundElevation
            if (Math.abs(runtime.groundElevation - previousGround) > 0.01)
              map.jumpTo(getFlightCamera(runtime, viewportHeight, fov))
            return
          }
          const keys = inputRef.current
          const previousAltitude = runtime.flight.altitudeMeters
          const previousBearing = runtime.cameraBearing
          const isTurningAround = steerAtBoundary(runtime, seconds)
          flightInput.turn =
            runtime.travel || isTurningAround
              ? 0
              : clamp(keys.turn + pointerInputRef.current.turn, -1, 1)
          flightInput.climb = runtime.travel
            ? 0
            : clamp(keys.climb + pointerInputRef.current.climb, -1, 1)
          flightInput.throttle = runtime.travel ? 0 : keys.throttle
          if (!isPausedRef.current) {
            advanceFlight(runtime, flightInput, seconds)
            keepInsideBounds(runtime, boundsRef.current)
            advanceTravel(now, seconds, previousAltitude)
            updateGround(now, seconds)
          }
          const pointer = pointerInputRef.current
          const view = viewRef.current
          const isStabilized =
            (pointer.isLooking || pointer.isPoiLooking) &&
            pointer.fov < flightCameraSettings.fovDefaultDegrees
          if (isStabilized) {
            const turn = shortestAngleDelta(
              previousBearing,
              runtime.cameraBearing,
            )
            pointer.yaw -= turn
            view.yaw -= turn
          }
          const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
          ).matches
          const response = reducedMotion
            ? 1
            : getSettlingProgress(
                flightCameraSettings.lookSettleSeconds,
                seconds,
              )
          const isLooking = pointer.isLooking || pointer.isPoiLooking
          const lookResponse =
            reducedMotion || isLooking
              ? response
              : getSettlingProgress(
                  flightCameraSettings.lookReturnSettleSeconds,
                  seconds,
                )
          view.yaw += shortestAngleDelta(view.yaw, pointer.yaw) * lookResponse
          view.pitch = lerp(view.pitch, pointer.pitch, lookResponse)
          view.fov = lerp(view.fov, pointer.fov, response)
          view.freeLookProgress = lerp(
            view.freeLookProgress,
            isLooking ? 1 : 0,
            lookResponse,
          )
          stabilization = lerp(stabilization, isStabilized ? 1 : 0, response)
          updateFlightCameraAnchor(
            cameraAnchor,
            runtime,
            stabilization,
            seconds,
            reducedMotion,
          )
          map.setVerticalFieldOfView(view.fov)
          map.jumpTo(
            getFlightCamera(
              runtime,
              viewportHeight,
              view.fov,
              view.yaw,
              view.pitch,
              view.freeLookProgress,
              cameraAnchor,
            ),
          )
          updateFlightVisual(visual, runtime)
          visual.lookYaw = view.yaw
          visual.lookPitch = view.pitch
          visual.fieldOfView = view.fov
          visual.freeLookProgress = view.freeLookProgress
          visual.poiFocusProgress = lerp(
            visual.poiFocusProgress,
            pointer.isPoiLooking ? 1 : 0,
            response,
          )

          if (now - lastReadoutPublish >= READOUT_PUBLISH_INTERVAL) {
            lastReadoutPublish = now
            setAltitudeMeters(
              Math.round(runtime.flight.altitudeMeters / 10) * 10,
            )
            setSpeedMetersPerSecond(
              Math.round(runtime.flight.speedMetersPerSecond / 10) * 10,
            )
          }
        } else {
          const planeProgress = getTransitionProgress(
            now,
            runtime.transitionStartedAt,
            flightTransitionSettings.exitDurationSeconds,
          )
          const cameraProgress = getTransitionProgress(
            now,
            runtime.transitionStartedAt,
            flightTransitionSettings.exitCameraDurationSeconds,
          )
          applyExitVisual(visual, runtime.exitFrom, planeProgress)
          map.jumpTo(
            blendCameras(
              runtime.exitCameraFrom,
              runtime.exitCameraTo,
              easeInOutCubic(cameraProgress),
            ),
          )
          if (planeProgress >= 1) visual.isVisible = false
          if (planeProgress >= 1 && cameraProgress >= 1) {
            window.cancelAnimationFrame(frameId)
            changePhase('off')
          }
        }
      } catch (error) {
        abortFlight(error)
      }
    }
    frameId = window.requestAnimationFrame(tick)

    return () => window.cancelAnimationFrame(frameId)
  }, [
    phase,
    mapRef,
    inputRef,
    pointerInputRef,
    changePhase,
    cameraAnchorRef,
    runtimeRef,
    visualRef,
    startupBlockedRef,
    boundsRef,
    isPausedRef,
    pausedAtRef,
    pauseAfterEntryRef,
    reportErrorRef,
    setAltitudeMeters,
    setSpeedMetersPerSecond,
    setIsPaused,
    viewRef,
  ])
}
