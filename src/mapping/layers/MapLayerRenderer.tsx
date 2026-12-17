/**
  File: MapLayerRenderer.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Draw the visible layers of the active study area on the map.

  Usage:
  - Rendered inside the map by ExploreMapExperience.

  Notes:
  - Polygons get a soft fill and an outline; lines are drawn as a single stroke.
 */

// Map library
import { Layer, Source } from 'react-map-gl/maplibre'

// Application code
import { useMapLayersContext } from './MapLayersContext'

export function MapLayerRenderer() {
  const { layers, isLayerVisible, getLayerColor } = useMapLayersContext()

  return (
    <>
      {layers.filter(isLayerVisible).map((layer) => {
        const color = getLayerColor(layer)

        return (
          <Source
            key={layer.id}
            id={`layer-${layer.id}`}
            type="geojson"
            data={layer.dataUrl}
          >
            {layer.kind === 'polygon' && (
              <Layer
                id={`layer-${layer.id}-fill`}
                type="fill"
                paint={{ 'fill-color': color, 'fill-opacity': 0.25 }}
              />
            )}
            <Layer
              id={`layer-${layer.id}-line`}
              type="line"
              layout={{ 'line-join': 'round', 'line-cap': 'round' }}
              paint={{ 'line-color': color, 'line-width': 2.5 }}
            />
          </Source>
        )
      })}
    </>
  )
}
