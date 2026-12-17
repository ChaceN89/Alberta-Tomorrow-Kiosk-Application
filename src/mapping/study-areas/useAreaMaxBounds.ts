/**
  File: useAreaMaxBounds.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Give the camera its study area limits only once it has arrived, sized to fit the arrival view.

  Usage:
  - Pass the map, a key that changes with the study area, and the area's drawn bounds.

  Notes:
  - Applying limits mid-flight snaps the camera into the box or bends the fly-to path.
  - Limits smaller than the screen would push the camera on arrival, so they include the
    size of the visible map when the camera lands.
 */

// React
import { useEffect, useState } from 'react'

// Map library
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import { getCameraBounds } from './studyAreaBounds'
import type { StudyAreaBounds } from './types'

// How long to wait for the fly-to to begin before deciding the camera is not moving.
const MOVE_START_GRACE_MS = 250

type AppliedBounds = { areaKey: string; bounds: StudyAreaBounds }

// Function: Camera limits for the area; undefined while the camera is travelling to it.
export function useAreaMaxBounds(
  map: MapLibreMap | null,
  areaKey: string,
  bounds: StudyAreaBounds | undefined,
) {
  const [applied, setApplied] = useState<AppliedBounds | null>(null)

  useEffect(() => {
    if (!map || !bounds) return

    let isCancelled = false
    const apply = () => {
      if (isCancelled) return
      const view = map.getBounds()
      setApplied({
        areaKey,
        bounds: getCameraBounds(bounds, [
          view.getEast() - view.getWest(),
          view.getNorth() - view.getSouth(),
        ]),
      })
    }
    const timer = window.setTimeout(() => {
      if (map.isMoving()) map.once('moveend', apply)
      else apply()
    }, MOVE_START_GRACE_MS)

    return () => {
      isCancelled = true
      window.clearTimeout(timer)
      map.off('moveend', apply)
    }
  }, [areaKey, bounds, map])

  return applied?.areaKey === areaKey ? applied.bounds : undefined
}
