/**
  File: createMapObjectLayer.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Create a MapLibre custom layer that draws one 3D object standing on the terrain.

  Usage:
  - MapObjectLayer adds one of these for each visible object.

  Notes:
  - Terrain height is read every frame, so the object follows terrain loading and exaggeration.
  - Terrain still hides parts of the object behind mountains.
 */

// Map library
import { MercatorCoordinate } from 'maplibre-gl'
import type { CustomLayerInterface, Map as MapLibreMap } from 'maplibre-gl'

// 3D libraries
import {
  AmbientLight,
  Camera,
  DirectionalLight,
  Matrix4,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import type { Group } from 'three'

// Application code
import type { MapObjectDefinition } from './types'

export const getObjectLayerId = (objectId: string) => `map-object-${objectId}`

export function createMapObjectLayer(
  definition: MapObjectDefinition,
  model: Group,
): CustomLayerInterface {
  const scene = new Scene()
  const camera = new Camera()
  const position = MercatorCoordinate.fromLngLat(definition.coordinates)
  const unitsPerMeter = position.meterInMercatorCoordinateUnits()
  const heading = ((definition.headingDegrees ?? 0) * Math.PI) / 180
  const world = new Matrix4()
  let renderer: WebGLRenderer | null = null
  let map: MapLibreMap | null = null

  model.rotation.z = -heading
  scene.add(model, new AmbientLight('#ffffff', 1.6))
  const sun = new DirectionalLight('#ffffff', 1.8)
  sun.position.set(0.4, -0.6, 1)
  scene.add(sun)

  return {
    id: getObjectLayerId(definition.id),
    type: 'custom',
    renderingMode: '3d',
    onAdd(addedMap, gl) {
      map = addedMap
      renderer = new WebGLRenderer({
        canvas: addedMap.getCanvas(),
        context: gl,
      })
      renderer.autoClear = false
    },
    render(_gl, { defaultProjectionData }) {
      if (!renderer || !map) return
      const elevation = map.queryTerrainElevation(definition.coordinates) ?? 0
      world
        .makeTranslation(position.x, position.y, elevation * unitsPerMeter)
        .scale(new Vector3(unitsPerMeter, -unitsPerMeter, unitsPerMeter))
      camera.projectionMatrix
        .fromArray(defaultProjectionData.mainMatrix)
        .multiply(world)
      renderer.resetState()
      renderer.render(scene, camera)
      map.triggerRepaint()
    },
    onRemove() {
      renderer?.dispose()
      renderer = null
      map = null
    },
  }
}
