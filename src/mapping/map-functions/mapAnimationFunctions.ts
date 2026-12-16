/**
  File: mapAnimationFunctions.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Convert map timing units and apply settling and reduced-motion behavior.

  Usage:
  - Imported by map camera controls, loading, and flyover utilities.

  Notes:
  - Configuration uses seconds; browser and MapLibre durations use milliseconds.
  - Settling times describe 95% progress toward a stationary target.
 */

function assertSeconds(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw new RangeError(
      'Map timing must be a finite, non-negative number of seconds.',
    )
  }
}

export function secondsToMilliseconds(seconds: number) {
  assertSeconds(seconds)
  const milliseconds = seconds * 1000
  if (!Number.isFinite(milliseconds)) {
    throw new RangeError(
      'Map timing is too large to represent in milliseconds.',
    )
  }
  return milliseconds
}

export function getSettlingProgress(
  settleSeconds: number,
  elapsedSeconds: number,
) {
  assertSeconds(settleSeconds)
  assertSeconds(elapsedSeconds)
  return settleSeconds === 0
    ? 1
    : 1 - Math.exp(-Math.log(20) * (elapsedSeconds / settleSeconds))
}

// Function: Disable map animation when the user requests reduced motion.
export function getAnimationDuration(durationSeconds: number) {
  const durationMs = secondsToMilliseconds(durationSeconds)
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 0
    : durationMs
}
