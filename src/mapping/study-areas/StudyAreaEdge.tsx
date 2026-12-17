/**
  File: StudyAreaEdge.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Draw a dashed line on the map along the edge of the active study area.

  Usage:
  - Rendered inside the map; pass the area's drawn bounds.

  Notes:
  - Renders nothing for unbounded areas.
 */

// Libraries
import { useMemo } from 'react'
import { Layer, Source } from 'react-map-gl/maplibre'

// Application code
import { studyAreaSettings } from '@/mapping/map-settings/globalMapSettings'
import { getEdgeLine, getEdgeWalls } from './studyAreaBounds'
import type { StudyAreaBounds } from './types'

export function StudyAreaEdge({
  bounds,
  showWall = false,
}: {
  bounds?: StudyAreaBounds
  showWall?: boolean
}) {
  const data = useMemo(() => (bounds ? getEdgeLine(bounds) : null), [bounds])
  const wallData = useMemo(
    () => (bounds ? getEdgeWalls(bounds) : null),
    [bounds],
  )
  if (!data) return null

  return (
    <>
      {showWall && wallData && (
        <Source id="study-area-wall" type="geojson" data={wallData}>
          <Layer
            id="study-area-wall-fill"
            type="fill-extrusion"
            paint={{
              'fill-extrusion-color': studyAreaSettings.edgeLineColor,
              'fill-extrusion-opacity': studyAreaSettings.wallOpacity,
              'fill-extrusion-height': studyAreaSettings.wallHeightMeters,
              'fill-extrusion-base': 0,
              'fill-extrusion-vertical-gradient': true,
            }}
          />
        </Source>
      )}
      <Source id="study-area-edge" type="geojson" data={data}>
        <Layer
          id="study-area-edge-casing"
          type="line"
          layout={{ 'line-join': 'round' }}
          paint={{
            'line-color': studyAreaSettings.edgeCasingColor,
            'line-width': 5,
            'line-opacity': 0.55,
          }}
        />
        <Layer
          id="study-area-edge-line"
          type="line"
          layout={{ 'line-join': 'round' }}
          paint={{
            'line-color': studyAreaSettings.edgeLineColor,
            'line-width': 2.5,
            'line-dasharray': [3, 2],
          }}
        />
      </Source>
    </>
  )
}
