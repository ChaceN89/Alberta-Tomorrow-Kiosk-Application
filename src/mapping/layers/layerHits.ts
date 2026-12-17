/**
  File: layerHits.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Find which visible layers, and which named parts of them, lie under a point on the map.

  Usage:
  - Called by LayerInspector on hover and click.

  Notes:
  - Lines are hit within a few pixels so thin lines are easy to point at.
  - Names come from each feature's name property; layers without names still report a hit.
 */

// Map library
import type { Map as MapLibreMap, PointLike } from 'maplibre-gl'

// Application code
import type { MapLayerDefinition } from './types'

export type LayerHit = {
  layerId: string
  names: string[]
}

const LINE_HIT_PADDING_PIXELS = 5
const LAYER_ID_PATTERN = /^layer-(.+)-(fill|line)$/

// Function: Layers (in the panel's order) with the names of the features at a screen point.
export function getLayerHits(
  map: MapLibreMap,
  point: { x: number; y: number },
  layers: readonly MapLayerDefinition[],
  isVisible: (layer: MapLayerDefinition) => boolean,
): LayerHit[] {
  const visible = layers.filter(isVisible)
  const query = (kind: MapLayerDefinition['kind'], padding: number) => {
    const ids = visible
      .filter((layer) => layer.kind === kind)
      .map((layer) => `layer-${layer.id}-${kind === 'line' ? 'line' : 'fill'}`)
      .filter((id) => map.getLayer(id))
    if (ids.length === 0) return []

    const area: [PointLike, PointLike] = [
      [point.x - padding, point.y - padding],
      [point.x + padding, point.y + padding],
    ]
    return map.queryRenderedFeatures(area, { layers: ids })
  }
  // Areas are hit exactly where the pointer is; thin lines need a little give.
  const features = [
    ...query('polygon', 0),
    ...query('line', LINE_HIT_PADDING_PIXELS),
  ]

  return visible.flatMap((layer) => {
    const matches = features.filter(
      (feature) => LAYER_ID_PATTERN.exec(feature.layer.id)?.[1] === layer.id,
    )
    if (matches.length === 0) return []

    const names = matches.flatMap((feature) => {
      const name: unknown = feature.properties?.[layer.nameProperty ?? 'name']
      return typeof name === 'string' && name ? [name] : []
    })
    return [{ layerId: layer.id, names: [...new Set(names)] }]
  })
}
