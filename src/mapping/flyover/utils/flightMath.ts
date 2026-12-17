/**
  File: flightMath.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Provide the math that moves the plane: angles, easing, position, and steering.

  Usage:
  - Imported by useFlyoverControls and the other flyover utilities.

  Notes:
  - Positions use a flat-earth approximation that is accurate over flight distances.
 */

// Application code
import {
  flightCameraSettings,
  flightMotionSettings,
} from '@/mapping/map-settings/globalMapSettings'
import type { FlightInput, FlightRuntime } from '../types'
import { getSettlingProgress } from '../../map-functions/mapAnimationFunctions'

const EARTH_RADIUS_METERS = 6371008.8
const MAX_LATITUDE = 85
const CLIMB_SETTLE_SECONDS = Math.log(20) / 4

export const IDLE_FLIGHT_INPUT: FlightInput = {
  turn: 0,
  climb: 0,
  throttle: 0,
}

export const degreesToRadians = (degrees: number) => (degrees * Math.PI) / 180

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

export const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount

export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

export const normalizeDegrees = (degrees: number) =>
  ((degrees % 360) + 360) % 360

// Function: Signed angle from one heading to another, from -180 to 180 degrees.
export const shortestAngleDelta = (from: number, to: number) =>
  normalizeDegrees(to - from + 180) - 180

// Function: Ease toward a target using its 95% settling time.
export const approach = (
  current: number,
  target: number,
  settleSeconds: number,
  seconds: number,
) => current + (target - current) * getSettlingProgress(settleSeconds, seconds)

// Function: Move a position along a heading by a distance in meters.
export function moveAlongHeading(
  longitude: number,
  latitude: number,
  headingDegrees: number,
  distanceMeters: number,
) {
  const heading = degreesToRadians(headingDegrees)
  const latitudeRadians = degreesToRadians(latitude)
  const northMeters = Math.cos(heading) * distanceMeters
  const eastMeters = Math.sin(heading) * distanceMeters
  const nextLatitude =
    latitude + (northMeters / EARTH_RADIUS_METERS) * (180 / Math.PI)
  const nextLongitude =
    longitude +
    (eastMeters / (EARTH_RADIUS_METERS * Math.cos(latitudeRadians))) *
      (180 / Math.PI)

  return {
    longitude: ((((nextLongitude + 180) % 360) + 360) % 360) - 180,
    latitude: clamp(nextLatitude, -MAX_LATITUDE, MAX_LATITUDE),
  }
}

// Function: Bearing in degrees from one position to another.
export function getBearingDegrees(
  from: [number, number],
  to: [number, number],
) {
  const middleLatitude = degreesToRadians((from[1] + to[1]) / 2)
  const east = (to[0] - from[0]) * Math.cos(middleLatitude)
  const north = to[1] - from[1]
  return normalizeDegrees((Math.atan2(east, north) * 180) / Math.PI)
}

// Function: Approximate distance in meters between two positions.
export function getDistanceMeters(
  from: [number, number],
  to: [number, number],
) {
  const middleLatitude = degreesToRadians((from[1] + to[1]) / 2)
  const east = degreesToRadians(to[0] - from[0]) * Math.cos(middleLatitude)
  const north = degreesToRadians(to[1] - from[1])
  return Math.hypot(east, north) * EARTH_RADIUS_METERS
}

// Function: Fastest climb or descent at an altitude, in meters per second.
export const getMaxClimbRate = (altitudeMeters: number) =>
  Math.max(
    flightMotionSettings.altitudeChangeRateMetersPerSecond,
    altitudeMeters * flightMotionSettings.altitudeChangeScale,
  )

// Function: Base speed at a throttle from 0 (slowest) to 1 (fastest), spaced evenly in ratio.
export const getBaseSpeed = (throttle: number) =>
  flightMotionSettings.minSpeedMetersPerSecond *
  (flightMotionSettings.maxSpeedMetersPerSecond /
    flightMotionSettings.minSpeedMetersPerSecond) **
    throttle

// Function: Throttle that gives a base speed.
export const getThrottleForSpeed = (speedMetersPerSecond: number) =>
  clamp(
    Math.log(
      speedMetersPerSecond / flightMotionSettings.minSpeedMetersPerSecond,
    ) /
      Math.log(
        flightMotionSettings.maxSpeedMetersPerSecond /
          flightMotionSettings.minSpeedMetersPerSecond,
      ),
    0,
    1,
  )

// Function: Speed multiplier for an altitude: 1 at the minimum, rising to the setting at the maximum.
export const getAltitudeSpeedMultiplier = (altitudeMeters: number) =>
  flightMotionSettings.altitudeSpeedMultiplier **
  clamp(
    Math.log(altitudeMeters / flightMotionSettings.minAltitudeMeters) /
      Math.log(
        flightMotionSettings.maxAltitudeMeters /
          flightMotionSettings.minAltitudeMeters,
      ),
    0,
    1,
  )

// Function: Step the flight forward by one frame of steering, speed, and altitude.
export function advanceFlight(
  runtime: FlightRuntime,
  input: FlightInput,
  seconds: number,
) {
  const { flight } = runtime

  runtime.turnRate = approach(
    runtime.turnRate,
    input.turn * flightMotionSettings.turnRateDegreesPerSecond,
    flightMotionSettings.turnSettleSeconds,
    seconds,
  )
  flight.headingDegrees = normalizeDegrees(
    flight.headingDegrees + runtime.turnRate * seconds,
  )
  runtime.cameraBearing = normalizeDegrees(
    runtime.cameraBearing +
      shortestAngleDelta(runtime.cameraBearing, flight.headingDegrees) *
        getSettlingProgress(flightCameraSettings.bearingSettleSeconds, seconds),
  )

  const sweepSeconds = flightMotionSettings.throttleSweepSeconds
  if (!Number.isFinite(sweepSeconds) || sweepSeconds <= 0) {
    throw new RangeError(
      'Throttle sweep time must be a finite number of seconds greater than zero.',
    )
  }
  runtime.throttle = clamp(
    runtime.throttle + (input.throttle * seconds) / sweepSeconds,
    0,
    1,
  )
  const targetSpeed =
    getBaseSpeed(runtime.throttle) *
    getAltitudeSpeedMultiplier(flight.altitudeMeters)
  flight.speedMetersPerSecond = approach(
    flight.speedMetersPerSecond,
    targetSpeed,
    targetSpeed < flight.speedMetersPerSecond
      ? flightMotionSettings.brakeSettleSeconds
      : flightMotionSettings.speedSettleSeconds,
    seconds,
  )

  runtime.climbRate = approach(
    runtime.climbRate,
    input.climb * getMaxClimbRate(flight.altitudeMeters),
    CLIMB_SETTLE_SECONDS,
    seconds,
  )
  const nextAltitude = flight.altitudeMeters + runtime.climbRate * seconds
  flight.altitudeMeters = clamp(
    nextAltitude,
    flightMotionSettings.minAltitudeMeters,
    flightMotionSettings.maxAltitudeMeters,
  )
  if (flight.altitudeMeters !== nextAltitude) runtime.climbRate = 0

  const moved = moveAlongHeading(
    flight.longitude,
    flight.latitude,
    flight.headingDegrees,
    flight.speedMetersPerSecond * seconds,
  )
  flight.longitude = moved.longitude
  flight.latitude = moved.latitude
}
