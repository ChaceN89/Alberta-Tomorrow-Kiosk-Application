/**
  File: flightVisual.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Work out how the plane looks on screen while flying and during transitions.

  Usage:
  - Imported by useFlyoverControls; FlightPlaneOverlay reads the result.

  Notes:
  - Steering banks the plane, climbing raises its nose, and the plane turns
    slightly ahead of the camera because the camera lags behind its heading.
 */

// Application code
import {
  flightCameraSettings,
  flightMotionSettings,
  planeAppearanceSettings,
} from '@/mapping/map-settings/globalMapSettings'
import type {
  FlightPoseAngles,
  FlightRuntime,
  FlightVisualState,
} from '../types'
import {
  clamp,
  easeInOutCubic,
  easeOutCubic,
  getMaxClimbRate,
  lerp,
  shortestAngleDelta,
} from './flightMath'

export function createFlightVisualState(): FlightVisualState {
  return {
    isVisible: false,
    yawDegrees: 0,
    pitchDegrees: 0,
    rollDegrees: 0,
    offsetX: 0,
    offsetY: planeAppearanceSettings.enterOffset,
    scale: 1,
    lookYaw: 0,
    lookPitch: 0,
    fieldOfView: flightCameraSettings.fovDefaultDegrees,
    freeLookProgress: 0,
    poiFocusProgress: 0,
  }
}

export function getFlightPlaneOpacity(
  distance: number,
  fieldOfView: number,
  poiFocusProgress: number,
) {
  const proximity = clamp(
    (distance - planeAppearanceSettings.fadeEndDistance) /
      Math.max(
        0.001,
        planeAppearanceSettings.fadeStartDistance -
          planeAppearanceSettings.fadeEndDistance,
      ),
    0,
    1,
  )
  const reveal = clamp(
    (fieldOfView -
      (flightCameraSettings.fovZoomOutDegrees -
        planeAppearanceSettings.poiRevealFovRangeDegrees)) /
      planeAppearanceSettings.poiRevealFovRangeDegrees,
    0,
    1,
  )
  return (
    proximity *
    proximity *
    (3 - 2 * proximity) *
    lerp(1, reveal * reveal * (3 - 2 * reveal), poiFocusProgress)
  )
}

// Function: Pose the plane from steering and climbing while it is flying.
export function updateFlightVisual(
  visual: FlightVisualState,
  runtime: FlightRuntime,
) {
  visual.isVisible = true
  visual.offsetX = 0
  visual.offsetY = 0
  visual.scale = 1
  visual.yawDegrees = shortestAngleDelta(
    runtime.cameraBearing,
    runtime.flight.headingDegrees,
  )
  visual.rollDegrees =
    clamp(
      runtime.turnRate / flightMotionSettings.turnRateDegreesPerSecond,
      -1,
      1,
    ) * planeAppearanceSettings.maxBankDegrees
  visual.pitchDegrees =
    clamp(
      runtime.climbRate / getMaxClimbRate(runtime.flight.altitudeMeters),
      -1,
      1,
    ) * planeAppearanceSettings.maxPitchDegrees
}

// Function: Rise the plane in from below the screen, nose up, as it catches the camera.
export function applyEnterVisual(visual: FlightVisualState, progress: number) {
  const remaining = 1 - easeOutCubic(progress)
  visual.offsetY = remaining * planeAppearanceSettings.enterOffset
  visual.pitchDegrees += remaining * planeAppearanceSettings.enterPitchDegrees
}

// Function: Bank the plane left and fly it off the left edge of the screen.
export function applyExitVisual(
  visual: FlightVisualState,
  from: FlightPoseAngles,
  progress: number,
) {
  const eased = easeInOutCubic(progress)
  visual.yawDegrees = lerp(
    from.yawDegrees,
    planeAppearanceSettings.exitYawDegrees,
    eased,
  )
  visual.rollDegrees = lerp(
    from.rollDegrees,
    planeAppearanceSettings.exitRollDegrees,
    eased,
  )
  visual.pitchDegrees = lerp(from.pitchDegrees, 0, eased)
  visual.offsetX = planeAppearanceSettings.exitOffsetX * eased * eased
  visual.offsetY = planeAppearanceSettings.exitOffsetY * eased
  visual.scale = lerp(1, planeAppearanceSettings.exitScale, eased)
}
