/**
  File: studyAreaBounds.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Turn a study area's drawn bounds into roaming bounds and an edge line.

  Usage:
  - getMovementBounds feeds the plane limit, getCameraBounds the camera limit; getEdgeLine feeds the edge layer.

  Notes:
  - Padding comes from studyAreaSettings, so players can roam past the line without feeling stuck.
 */

// Application code
import { studyAreaSettings } from '@/mapping/map-settings/globalMapSettings'
import type { StudyAreaBounds } from './types'

// Function: Grow bounds by a padding in degrees on each side, staying on the map.
function padBounds(
  [[west, south], [east, north]]: StudyAreaBounds,
  padX: number,
  padY: number,
): StudyAreaBounds {
  return [
    [Math.max(west - padX, -180), Math.max(south - padY, -85)],
    [Math.min(east + padX, 180), Math.min(north + padY, 85)],
  ]
}

// Function: Limits the plane turns around at: the drawn bounds plus roaming padding.
export function getMovementBounds(
  bounds: StudyAreaBounds | undefined,
): StudyAreaBounds | undefined {
  if (!bounds) return undefined
  const [[west, south], [east, north]] = bounds
  const { planePaddingFraction, planeMinPaddingDegrees } = studyAreaSettings
  return padBounds(
    bounds,
    Math.max((east - west) * planePaddingFraction, planeMinPaddingDegrees),
    Math.max((north - south) * planePaddingFraction, planeMinPaddingDegrees),
  )
}

// Function: Limits for the camera. At least the plane's room, plus enough to hold the
// arrival view, given the size of the visible map in degrees.
export function getCameraBounds(
  bounds: StudyAreaBounds,
  viewSpan: readonly [number, number],
): StudyAreaBounds {
  const [[west, south], [east, north]] = bounds
  const { cameraPaddingFraction, cameraViewportPadding } = studyAreaSettings
  const plane = getMovementBounds(bounds) ?? bounds
  return padBounds(
    bounds,
    Math.max(
      (east - west) * cameraPaddingFraction,
      viewSpan[0] * cameraViewportPadding,
      bounds[0][0] - plane[0][0],
    ),
    Math.max(
      (north - south) * cameraPaddingFraction,
      viewSpan[1] * cameraViewportPadding,
      bounds[0][1] - plane[0][1],
    ),
  )
}

// Function: Closed line around the drawn bounds.
export function getEdgeLine(bounds: StudyAreaBounds) {
  const [[west, south], [east, north]] = bounds
  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'LineString' as const,
      coordinates: [
        [west, south],
        [east, south],
        [east, north],
        [west, north],
        [west, south],
      ],
    },
  }
}

// Function: Four narrow polygons that form a raised wall along the drawn edge.
export function getEdgeWalls(bounds: StudyAreaBounds) {
  const [[west, south], [east, north]] = bounds
  const { wallThicknessFraction, wallMinThicknessDegrees } = studyAreaSettings
  const horizontalThickness = Math.max(
    (north - south) * wallThicknessFraction,
    wallMinThicknessDegrees,
  )
  const verticalThickness = Math.max(
    (east - west) * wallThicknessFraction,
    wallMinThicknessDegrees,
  )
  const polygon = (coordinates: readonly (readonly [number, number])[]) => ({
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [
        [...coordinates, coordinates[0]].map(([longitude, latitude]) => [
          longitude,
          latitude,
        ]),
      ],
    },
  })

  return {
    type: 'FeatureCollection' as const,
    features: [
      polygon([
        [west, south],
        [east, south],
        [east, south + horizontalThickness],
        [west, south + horizontalThickness],
      ]),
      polygon([
        [west, north - horizontalThickness],
        [east, north - horizontalThickness],
        [east, north],
        [west, north],
      ]),
      polygon([
        [west, south],
        [west + verticalThickness, south],
        [west + verticalThickness, north],
        [west, north],
      ]),
      polygon([
        [east - verticalThickness, south],
        [east, south],
        [east, north],
        [east - verticalThickness, north],
      ]),
    ],
  }
}
