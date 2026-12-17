/**
  File: flightBounds.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Keep the plane inside its study area and turn it around when it reaches an edge.

  Usage:
  - advanceFlight calls steerAtBoundary before moving and keepInsideBounds after.

  Notes:
  - Unbounded areas use the whole map, so the plane turns at the north and south limits.
  - The turn takes flightMotionSettings.boundaryTurnSeconds and ignores steering input.
 */

// Application code
import { flightMotionSettings } from '@/mapping/map-settings/globalMapSettings'
import type { StudyAreaBounds } from '@/mapping/study-areas/types'
import type { FlightRuntime } from '../types'
import {
  degreesToRadians,
  easeInOutCubic,
  normalizeDegrees,
  shortestAngleDelta,
} from './flightMath'

export const WORLD_BOUNDS: StudyAreaBounds = [
  [-180, -85],
  [180, 85],
]

// Function: Heading that bounces off the edges the plane has crossed.
function getReflectedHeading(
  runtime: FlightRuntime,
  bounds: StudyAreaBounds,
): number | null {
  const { longitude, latitude, headingDegrees } = runtime.flight
  const heading = degreesToRadians(headingDegrees)
  let east = Math.sin(heading)
  let north = Math.cos(heading)
  let isLeaving = false

  if (
    (longitude <= bounds[0][0] && east < 0) ||
    (longitude >= bounds[1][0] && east > 0)
  ) {
    east = -east
    isLeaving = true
  }
  if (
    (latitude <= bounds[0][1] && north < 0) ||
    (latitude >= bounds[1][1] && north > 0)
  ) {
    north = -north
    isLeaving = true
  }
  return isLeaving
    ? normalizeDegrees((Math.atan2(east, north) * 180) / Math.PI)
    : null
}

// Function: Apply the turn-around heading for this frame. Returns true while turning.
export function steerAtBoundary(runtime: FlightRuntime, seconds: number) {
  const turn = runtime.boundaryTurn
  if (!turn) return false

  const duration = flightMotionSettings.boundaryTurnSeconds
  turn.elapsedSeconds += seconds
  const progress =
    duration <= 0 ? 1 : Math.min(turn.elapsedSeconds / duration, 1)
  runtime.flight.headingDegrees = normalizeDegrees(
    turn.fromHeading + turn.headingChange * easeInOutCubic(progress),
  )
  runtime.turnRate = 0
  if (progress >= 1) runtime.boundaryTurn = null
  return true
}

// Function: Pin the plane to the bounds and start a turn-around if it is leaving.
export function keepInsideBounds(
  runtime: FlightRuntime,
  bounds: StudyAreaBounds | undefined,
) {
  const area = bounds ?? WORLD_BOUNDS
  const { flight } = runtime
  const longitude = Math.min(Math.max(flight.longitude, area[0][0]), area[1][0])
  const latitude = Math.min(Math.max(flight.latitude, area[0][1]), area[1][1])
  flight.longitude = longitude
  flight.latitude = latitude

  if (runtime.boundaryTurn) return
  const reflected = getReflectedHeading(runtime, area)
  if (reflected === null) return
  runtime.boundaryTurn = {
    fromHeading: flight.headingDegrees,
    headingChange: shortestAngleDelta(flight.headingDegrees, reflected),
    elapsedSeconds: 0,
  }
}
