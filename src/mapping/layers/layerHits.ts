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
import type {
  Feature,
  FeatureCollection,
  Geometry,
  LineString,
  MultiLineString,
  MultiPolygon,
  Polygon,
  Position,
} from 'geojson'

// Application code
import type { MapLayerDefinition } from './types'

export type LayerHit = {
  layerId: string
  names: string[]
}

const layerDataCache = new Map<string, Promise<FeatureCollection>>()

const LINE_HIT_PADDING_PIXELS = 5
const POLYGON_HIT_PADDING_PIXELS = 2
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
  // Pitched terrain can shift polygon edges by a pixel; lines need a little more give.
  const features = [
    ...query('polygon', POLYGON_HIT_PADDING_PIXELS),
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

function pointInRing(point: [number, number], ring: Position[]) {
  let inside = false
  for (
    let index = 0, previous = ring.length - 1;
    index < ring.length;
    previous = index++
  ) {
    const [x, y] = ring[index]
    const [previousX, previousY] = ring[previous]
    if (
      y > point[1] !== previousY > point[1] &&
      point[0] < ((previousX - x) * (point[1] - y)) / (previousY - y) + x
    ) {
      inside = !inside
    }
  }
  return inside
}

function pointInPolygon(point: [number, number], polygon: Polygon) {
  return (
    pointInRing(point, polygon.coordinates[0]) &&
    polygon.coordinates.slice(1).every((hole) => !pointInRing(point, hole))
  )
}

function squaredDistanceToSegment(
  point: [number, number],
  start: Position,
  end: Position,
) {
  const x = end[0] - start[0]
  const y = end[1] - start[1]
  const lengthSquared = x * x + y * y
  if (lengthSquared === 0) {
    return (point[0] - start[0]) ** 2 + (point[1] - start[1]) ** 2
  }
  const amount = Math.max(
    0,
    Math.min(
      1,
      ((point[0] - start[0]) * x + (point[1] - start[1]) * y) / lengthSquared,
    ),
  )
  return (
    (point[0] - (start[0] + amount * x)) ** 2 +
    (point[1] - (start[1] + amount * y)) ** 2
  )
}

function lineContains(
  point: [number, number],
  line: LineString | MultiLineString,
) {
  const toleranceSquared = 0.0004 ** 2
  const lines =
    line.type === 'LineString' ? [line.coordinates] : line.coordinates
  return lines.some((coordinates) =>
    coordinates.some(
      (_, index) =>
        index > 0 &&
        squaredDistanceToSegment(
          point,
          coordinates[index - 1],
          coordinates[index],
        ) <= toleranceSquared,
    ),
  )
}

function geometryContains(
  point: [number, number],
  geometry: Geometry,
): boolean {
  switch (geometry.type) {
    case 'Polygon':
      return pointInPolygon(point, geometry)
    case 'MultiPolygon':
      return (geometry as MultiPolygon).coordinates.some((coordinates) =>
        pointInPolygon(point, { type: 'Polygon', coordinates }),
      )
    case 'LineString':
    case 'MultiLineString':
      return lineContains(point, geometry)
    case 'GeometryCollection':
      return geometry.geometries.some((entry) => geometryContains(point, entry))
    default:
      return false
  }
}

async function loadLayerData(layer: MapLayerDefinition) {
  const cached = layerDataCache.get(layer.id)
  if (cached) return cached

  const request = fetch(layer.dataUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Unable to load layer "${layer.id}" for geographic inspection.`,
        )
      }
      return response.json()
    })
    .then((data: unknown) => {
      const geojson = data as FeatureCollection | Feature
      return geojson.type === 'FeatureCollection'
        ? geojson
        : ({
            type: 'FeatureCollection',
            features: [geojson],
          } satisfies FeatureCollection)
    })
  layerDataCache.set(layer.id, request)
  request.catch(() => layerDataCache.delete(layer.id))
  return request
}

export async function getLayerHitsAtCoordinates(
  coordinates: [number, number],
  layers: readonly MapLayerDefinition[],
  isVisible: (layer: MapLayerDefinition) => boolean,
): Promise<LayerHit[]> {
  const hits = await Promise.all(
    layers.filter(isVisible).map(async (layer): Promise<LayerHit | null> => {
      try {
        const data = await loadLayerData(layer)
        const features = data.features.filter(
          (feature) =>
            feature.geometry && geometryContains(coordinates, feature.geometry),
        )
        if (features.length === 0) return null
        const names = features.flatMap((feature) => {
          const name: unknown =
            feature.properties?.[layer.nameProperty ?? 'name']
          return typeof name === 'string' && name ? [name] : []
        })
        return { layerId: layer.id, names: [...new Set(names)] }
      } catch (error) {
        console.warn(error)
        return null
      }
    }),
  )

  return hits.filter((hit): hit is LayerHit => hit !== null)
}
